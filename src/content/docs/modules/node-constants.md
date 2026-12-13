---
title: "node:constants"
description: "Node-compatible merged constants (`node:constants`)."
---

Node-compatible merged constants (`node:constants`).

Flattens `os.constants` (errno, signals, priority, dlopen), `fs.constants`,
and `crypto.constants` into one object, matching Node's `node:constants`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:constants"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Flattens <code>os.constants</code>, <code>fs.constants</code>, and <code>crypto.constants</code> into one merged object, matching Node's deprecated <code>node:constants</code> module. The <code>node:constants</code> / <code>fs.constants</code> prototype is frozen. Runs on both <code>vjs</code> and native <code>vjs-lite</code>; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import constants from "node:constants";

console.log(constants.ENOENT, constants.SIGHUP, constants.F_OK);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (90)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#uv_udp_reuseaddr"><div class="vael-api-toc-name"><code>UV_UDP_REUSEADDR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sighup"><div class="vael-api-toc-name"><code>SIGHUP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigint"><div class="vael-api-toc-name"><code>SIGINT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigquit"><div class="vael-api-toc-name"><code>SIGQUIT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigill"><div class="vael-api-toc-name"><code>SIGILL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigtrap"><div class="vael-api-toc-name"><code>SIGTRAP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigabrt"><div class="vael-api-toc-name"><code>SIGABRT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigbus"><div class="vael-api-toc-name"><code>SIGBUS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigfpe"><div class="vael-api-toc-name"><code>SIGFPE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigkill"><div class="vael-api-toc-name"><code>SIGKILL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigusr1"><div class="vael-api-toc-name"><code>SIGUSR1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigsegv"><div class="vael-api-toc-name"><code>SIGSEGV</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigusr2"><div class="vael-api-toc-name"><code>SIGUSR2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigpipe"><div class="vael-api-toc-name"><code>SIGPIPE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigalrm"><div class="vael-api-toc-name"><code>SIGALRM</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigterm"><div class="vael-api-toc-name"><code>SIGTERM</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigchld"><div class="vael-api-toc-name"><code>SIGCHLD</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigcont"><div class="vael-api-toc-name"><code>SIGCONT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigstop"><div class="vael-api-toc-name"><code>SIGSTOP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sigtstp"><div class="vael-api-toc-name"><code>SIGTSTP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eperm"><div class="vael-api-toc-name"><code>EPERM</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enoent"><div class="vael-api-toc-name"><code>ENOENT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#esrch"><div class="vael-api-toc-name"><code>ESRCH</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eintr"><div class="vael-api-toc-name"><code>EINTR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eio"><div class="vael-api-toc-name"><code>EIO</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enxio"><div class="vael-api-toc-name"><code>ENXIO</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#e2big"><div class="vael-api-toc-name"><code>E2BIG</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enoexec"><div class="vael-api-toc-name"><code>ENOEXEC</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ebadf"><div class="vael-api-toc-name"><code>EBADF</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#echild"><div class="vael-api-toc-name"><code>ECHILD</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eagain"><div class="vael-api-toc-name"><code>EAGAIN</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enomem"><div class="vael-api-toc-name"><code>ENOMEM</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eacces"><div class="vael-api-toc-name"><code>EACCES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#efault"><div class="vael-api-toc-name"><code>EFAULT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ebusy"><div class="vael-api-toc-name"><code>EBUSY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eexist"><div class="vael-api-toc-name"><code>EEXIST</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#exdev"><div class="vael-api-toc-name"><code>EXDEV</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enodev"><div class="vael-api-toc-name"><code>ENODEV</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enotdir"><div class="vael-api-toc-name"><code>ENOTDIR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eisdir"><div class="vael-api-toc-name"><code>EISDIR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#einval"><div class="vael-api-toc-name"><code>EINVAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enfile"><div class="vael-api-toc-name"><code>ENFILE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#emfile"><div class="vael-api-toc-name"><code>EMFILE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enotty"><div class="vael-api-toc-name"><code>ENOTTY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#efbig"><div class="vael-api-toc-name"><code>EFBIG</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enospc"><div class="vael-api-toc-name"><code>ENOSPC</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#espipe"><div class="vael-api-toc-name"><code>ESPIPE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#erofs"><div class="vael-api-toc-name"><code>EROFS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#epipe"><div class="vael-api-toc-name"><code>EPIPE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#erange"><div class="vael-api-toc-name"><code>ERANGE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enosys"><div class="vael-api-toc-name"><code>ENOSYS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#enotempty"><div class="vael-api-toc-name"><code>ENOTEMPTY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#eloop"><div class="vael-api-toc-name"><code>ELOOP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#etimedout"><div class="vael-api-toc-name"><code>ETIMEDOUT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#econnrefused"><div class="vael-api-toc-name"><code>ECONNREFUSED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_low"><div class="vael-api-toc-name"><code>PRIORITY_LOW</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_below_normal"><div class="vael-api-toc-name"><code>PRIORITY_BELOW_NORMAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_normal"><div class="vael-api-toc-name"><code>PRIORITY_NORMAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_above_normal"><div class="vael-api-toc-name"><code>PRIORITY_ABOVE_NORMAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_high"><div class="vael-api-toc-name"><code>PRIORITY_HIGH</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#priority_highest"><div class="vael-api-toc-name"><code>PRIORITY_HIGHEST</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rtld_lazy"><div class="vael-api-toc-name"><code>RTLD_LAZY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rtld_now"><div class="vael-api-toc-name"><code>RTLD_NOW</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rtld_global"><div class="vael-api-toc-name"><code>RTLD_GLOBAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rtld_local"><div class="vael-api-toc-name"><code>RTLD_LOCAL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#f_ok"><div class="vael-api-toc-name"><code>F_OK</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#r_ok"><div class="vael-api-toc-name"><code>R_OK</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#w_ok"><div class="vael-api-toc-name"><code>W_OK</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#x_ok"><div class="vael-api-toc-name"><code>X_OK</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#copyfile_excl"><div class="vael-api-toc-name"><code>COPYFILE_EXCL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#copyfile_ficlone"><div class="vael-api-toc-name"><code>COPYFILE_FICLONE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#copyfile_ficlone_force"><div class="vael-api-toc-name"><code>COPYFILE_FICLONE_FORCE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#openssl_version_number"><div class="vael-api-toc-name"><code>OPENSSL_VERSION_NUMBER</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_all"><div class="vael-api-toc-name"><code>SSL_OP_ALL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_sslv2"><div class="vael-api-toc-name"><code>SSL_OP_NO_SSLv2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_sslv3"><div class="vael-api-toc-name"><code>SSL_OP_NO_SSLv3</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_tlsv1"><div class="vael-api-toc-name"><code>SSL_OP_NO_TLSv1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_tlsv1_1"><div class="vael-api-toc-name"><code>SSL_OP_NO_TLSv1_1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_tlsv1_2"><div class="vael-api-toc-name"><code>SSL_OP_NO_TLSv1_2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ssl_op_no_tlsv1_3"><div class="vael-api-toc-name"><code>SSL_OP_NO_TLSv1_3</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pkcs1_padding"><div class="vael-api-toc-name"><code>RSA_PKCS1_PADDING</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pkcs1_oaep_padding"><div class="vael-api-toc-name"><code>RSA_PKCS1_OAEP_PADDING</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pkcs1_pss_padding"><div class="vael-api-toc-name"><code>RSA_PKCS1_PSS_PADDING</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pss_saltlen_digest"><div class="vael-api-toc-name"><code>RSA_PSS_SALTLEN_DIGEST</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pss_saltlen_max_sign"><div class="vael-api-toc-name"><code>RSA_PSS_SALTLEN_MAX_SIGN</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#rsa_pss_saltlen_auto"><div class="vael-api-toc-name"><code>RSA_PSS_SALTLEN_AUTO</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#point_conversion_compressed"><div class="vael-api-toc-name"><code>POINT_CONVERSION_COMPRESSED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#point_conversion_uncompressed"><div class="vael-api-toc-name"><code>POINT_CONVERSION_UNCOMPRESSED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#defaultcorecipherlist"><div class="vael-api-toc-name"><code>defaultCoreCipherList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#defaultcipherlist"><div class="vael-api-toc-name"><code>defaultCipherList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Default export of the merged constants object.</div></a>
</div></div>
</div>

## Constants

### UV_UDP_REUSEADDR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> UV_UDP_REUSEADDR: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGHUP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGHUP: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGINT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGINT: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGQUIT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGQUIT: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGILL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGILL: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGTRAP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGTRAP: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGABRT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGABRT: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGBUS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGBUS: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGFPE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGFPE: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGKILL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGKILL: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGUSR1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGUSR1: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGSEGV

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGSEGV: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGUSR2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGUSR2: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGPIPE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGPIPE: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGALRM

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGALRM: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGTERM

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGTERM: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGCHLD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGCHLD: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGCONT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGCONT: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGSTOP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGSTOP: <span class="vael-tok-kw">number</span>;</code></pre>

### SIGTSTP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGTSTP: <span class="vael-tok-kw">number</span>;</code></pre>

### EPERM

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EPERM: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOENT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOENT: <span class="vael-tok-kw">number</span>;</code></pre>

### ESRCH

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ESRCH: <span class="vael-tok-kw">number</span>;</code></pre>

### EINTR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EINTR: <span class="vael-tok-kw">number</span>;</code></pre>

### EIO

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EIO: <span class="vael-tok-kw">number</span>;</code></pre>

### ENXIO

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENXIO: <span class="vael-tok-kw">number</span>;</code></pre>

### E2BIG

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> E2BIG: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOEXEC

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOEXEC: <span class="vael-tok-kw">number</span>;</code></pre>

### EBADF

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EBADF: <span class="vael-tok-kw">number</span>;</code></pre>

### ECHILD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ECHILD: <span class="vael-tok-kw">number</span>;</code></pre>

### EAGAIN

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EAGAIN: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOMEM

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOMEM: <span class="vael-tok-kw">number</span>;</code></pre>

### EACCES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EACCES: <span class="vael-tok-kw">number</span>;</code></pre>

### EFAULT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EFAULT: <span class="vael-tok-kw">number</span>;</code></pre>

### EBUSY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EBUSY: <span class="vael-tok-kw">number</span>;</code></pre>

### EEXIST

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EEXIST: <span class="vael-tok-kw">number</span>;</code></pre>

### EXDEV

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EXDEV: <span class="vael-tok-kw">number</span>;</code></pre>

### ENODEV

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENODEV: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOTDIR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOTDIR: <span class="vael-tok-kw">number</span>;</code></pre>

### EISDIR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EISDIR: <span class="vael-tok-kw">number</span>;</code></pre>

### EINVAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EINVAL: <span class="vael-tok-kw">number</span>;</code></pre>

### ENFILE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENFILE: <span class="vael-tok-kw">number</span>;</code></pre>

### EMFILE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EMFILE: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOTTY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOTTY: <span class="vael-tok-kw">number</span>;</code></pre>

### EFBIG

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EFBIG: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOSPC

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOSPC: <span class="vael-tok-kw">number</span>;</code></pre>

### ESPIPE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ESPIPE: <span class="vael-tok-kw">number</span>;</code></pre>

### EROFS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EROFS: <span class="vael-tok-kw">number</span>;</code></pre>

### EPIPE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EPIPE: <span class="vael-tok-kw">number</span>;</code></pre>

### ERANGE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ERANGE: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOSYS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOSYS: <span class="vael-tok-kw">number</span>;</code></pre>

### ENOTEMPTY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ENOTEMPTY: <span class="vael-tok-kw">number</span>;</code></pre>

### ELOOP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ELOOP: <span class="vael-tok-kw">number</span>;</code></pre>

### ETIMEDOUT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ETIMEDOUT: <span class="vael-tok-kw">number</span>;</code></pre>

### ECONNREFUSED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ECONNREFUSED: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_LOW

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_LOW: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_BELOW_NORMAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_BELOW_NORMAL: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_NORMAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_NORMAL: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_ABOVE_NORMAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_ABOVE_NORMAL: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_HIGH

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_HIGH: <span class="vael-tok-kw">number</span>;</code></pre>

### PRIORITY_HIGHEST

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PRIORITY_HIGHEST: <span class="vael-tok-kw">number</span>;</code></pre>

### RTLD_LAZY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RTLD_LAZY: <span class="vael-tok-kw">number</span>;</code></pre>

### RTLD_NOW

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RTLD_NOW: <span class="vael-tok-kw">number</span>;</code></pre>

### RTLD_GLOBAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RTLD_GLOBAL: <span class="vael-tok-kw">number</span>;</code></pre>

### RTLD_LOCAL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RTLD_LOCAL: <span class="vael-tok-kw">number</span>;</code></pre>

### F_OK

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> F_OK: <span class="vael-tok-kw">number</span>;</code></pre>

### R_OK

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> R_OK: <span class="vael-tok-kw">number</span>;</code></pre>

### W_OK

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> W_OK: <span class="vael-tok-kw">number</span>;</code></pre>

### X_OK

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> X_OK: <span class="vael-tok-kw">number</span>;</code></pre>

### COPYFILE_EXCL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> COPYFILE_EXCL: <span class="vael-tok-kw">number</span>;</code></pre>

### COPYFILE_FICLONE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> COPYFILE_FICLONE: <span class="vael-tok-kw">number</span>;</code></pre>

### COPYFILE_FICLONE_FORCE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> COPYFILE_FICLONE_FORCE: <span class="vael-tok-kw">number</span>;</code></pre>

### OPENSSL_VERSION_NUMBER

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> OPENSSL_VERSION_NUMBER: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_ALL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_ALL: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_SSLv2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_SSLv2: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_SSLv3

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_SSLv3: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_TLSv1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_TLSv1: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_TLSv1_1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_TLSv1_1: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_TLSv1_2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_TLSv1_2: <span class="vael-tok-kw">number</span>;</code></pre>

### SSL_OP_NO_TLSv1_3

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SSL_OP_NO_TLSv1_3: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PKCS1_PADDING

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PKCS1_PADDING: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PKCS1_OAEP_PADDING

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PKCS1_OAEP_PADDING: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PKCS1_PSS_PADDING

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PKCS1_PSS_PADDING: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PSS_SALTLEN_DIGEST

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PSS_SALTLEN_DIGEST: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PSS_SALTLEN_MAX_SIGN

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PSS_SALTLEN_MAX_SIGN: <span class="vael-tok-kw">number</span>;</code></pre>

### RSA_PSS_SALTLEN_AUTO

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RSA_PSS_SALTLEN_AUTO: <span class="vael-tok-kw">number</span>;</code></pre>

### POINT_CONVERSION_COMPRESSED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> POINT_CONVERSION_COMPRESSED: <span class="vael-tok-kw">number</span>;</code></pre>

### POINT_CONVERSION_UNCOMPRESSED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> POINT_CONVERSION_UNCOMPRESSED: <span class="vael-tok-kw">number</span>;</code></pre>

### defaultCoreCipherList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> defaultCoreCipherList: <span class="vael-tok-kw">string</span>;</code></pre>

### defaultCipherList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> defaultCipherList: <span class="vael-tok-kw">string</span>;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  UV_UDP_REUSEADDR: <span class="vael-tok-kw">number</span>;
  SIGHUP: <span class="vael-tok-kw">number</span>;
  SIGINT: <span class="vael-tok-kw">number</span>;
  SIGQUIT: <span class="vael-tok-kw">number</span>;
  SIGILL: <span class="vael-tok-kw">number</span>;
  SIGTRAP: <span class="vael-tok-kw">number</span>;
  SIGABRT: <span class="vael-tok-kw">number</span>;
  SIGBUS: <span class="vael-tok-kw">number</span>;
  SIGFPE: <span class="vael-tok-kw">number</span>;
  SIGKILL: <span class="vael-tok-kw">number</span>;
  SIGUSR1: <span class="vael-tok-kw">number</span>;
  SIGSEGV: <span class="vael-tok-kw">number</span>;
  SIGUSR2: <span class="vael-tok-kw">number</span>;
  SIGPIPE: <span class="vael-tok-kw">number</span>;
  SIGALRM: <span class="vael-tok-kw">number</span>;
  SIGTERM: <span class="vael-tok-kw">number</span>;
  SIGCHLD: <span class="vael-tok-kw">number</span>;
  SIGCONT: <span class="vael-tok-kw">number</span>;
  SIGSTOP: <span class="vael-tok-kw">number</span>;
  SIGTSTP: <span class="vael-tok-kw">number</span>;
  EPERM: <span class="vael-tok-kw">number</span>;
  ENOENT: <span class="vael-tok-kw">number</span>;
  ESRCH: <span class="vael-tok-kw">number</span>;
  EINTR: <span class="vael-tok-kw">number</span>;
  EIO: <span class="vael-tok-kw">number</span>;
  ENXIO: <span class="vael-tok-kw">number</span>;
  E2BIG: <span class="vael-tok-kw">number</span>;
  ENOEXEC: <span class="vael-tok-kw">number</span>;
  EBADF: <span class="vael-tok-kw">number</span>;
  ECHILD: <span class="vael-tok-kw">number</span>;
  EAGAIN: <span class="vael-tok-kw">number</span>;
  ENOMEM: <span class="vael-tok-kw">number</span>;
  EACCES: <span class="vael-tok-kw">number</span>;
  EFAULT: <span class="vael-tok-kw">number</span>;
  EBUSY: <span class="vael-tok-kw">number</span>;
  EEXIST: <span class="vael-tok-kw">number</span>;
  EXDEV: <span class="vael-tok-kw">number</span>;
  ENODEV: <span class="vael-tok-kw">number</span>;
  ENOTDIR: <span class="vael-tok-kw">number</span>;
  EISDIR: <span class="vael-tok-kw">number</span>;
  EINVAL: <span class="vael-tok-kw">number</span>;
  ENFILE: <span class="vael-tok-kw">number</span>;
  EMFILE: <span class="vael-tok-kw">number</span>;
  ENOTTY: <span class="vael-tok-kw">number</span>;
  EFBIG: <span class="vael-tok-kw">number</span>;
  ENOSPC: <span class="vael-tok-kw">number</span>;
  ESPIPE: <span class="vael-tok-kw">number</span>;
  EROFS: <span class="vael-tok-kw">number</span>;
  EPIPE: <span class="vael-tok-kw">number</span>;
  ERANGE: <span class="vael-tok-kw">number</span>;
  ENOSYS: <span class="vael-tok-kw">number</span>;
  ENOTEMPTY: <span class="vael-tok-kw">number</span>;
  ELOOP: <span class="vael-tok-kw">number</span>;
  ETIMEDOUT: <span class="vael-tok-kw">number</span>;
  ECONNREFUSED: <span class="vael-tok-kw">number</span>;
  PRIORITY_LOW: <span class="vael-tok-kw">number</span>;
  PRIORITY_BELOW_NORMAL: <span class="vael-tok-kw">number</span>;
  PRIORITY_NORMAL: <span class="vael-tok-kw">number</span>;
  PRIORITY_ABOVE_NORMAL: <span class="vael-tok-kw">number</span>;
  PRIORITY_HIGH: <span class="vael-tok-kw">number</span>;
  PRIORITY_HIGHEST: <span class="vael-tok-kw">number</span>;
  RTLD_LAZY: <span class="vael-tok-kw">number</span>;
  RTLD_NOW: <span class="vael-tok-kw">number</span>;
  RTLD_GLOBAL: <span class="vael-tok-kw">number</span>;
  RTLD_LOCAL: <span class="vael-tok-kw">number</span>;
  F_OK: <span class="vael-tok-kw">number</span>;
  R_OK: <span class="vael-tok-kw">number</span>;
  W_OK: <span class="vael-tok-kw">number</span>;
  X_OK: <span class="vael-tok-kw">number</span>;
  COPYFILE_EXCL: <span class="vael-tok-kw">number</span>;
  COPYFILE_FICLONE: <span class="vael-tok-kw">number</span>;
  COPYFILE_FICLONE_FORCE: <span class="vael-tok-kw">number</span>;
  OPENSSL_VERSION_NUMBER: <span class="vael-tok-kw">number</span>;
  SSL_OP_ALL: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_SSLv2: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_SSLv3: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_TLSv1: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_TLSv1_1: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_TLSv1_2: <span class="vael-tok-kw">number</span>;
  SSL_OP_NO_TLSv1_3: <span class="vael-tok-kw">number</span>;
  RSA_PKCS1_PADDING: <span class="vael-tok-kw">number</span>;
  RSA_PKCS1_OAEP_PADDING: <span class="vael-tok-kw">number</span>;
  RSA_PKCS1_PSS_PADDING: <span class="vael-tok-kw">number</span>;
  RSA_PSS_SALTLEN_DIGEST: <span class="vael-tok-kw">number</span>;
  RSA_PSS_SALTLEN_MAX_SIGN: <span class="vael-tok-kw">number</span>;
  RSA_PSS_SALTLEN_AUTO: <span class="vael-tok-kw">number</span>;
  POINT_CONVERSION_COMPRESSED: <span class="vael-tok-kw">number</span>;
  POINT_CONVERSION_UNCOMPRESSED: <span class="vael-tok-kw">number</span>;
  defaultCoreCipherList: <span class="vael-tok-kw">string</span>;
  defaultCipherList: <span class="vael-tok-kw">string</span>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export of the merged constants object.
