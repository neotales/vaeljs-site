import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightBlog from "starlight-blog";

const themeInitScript = `(() => {
  try {
    var valid = ['shades-of-jade', 'osaka-jade', 'jade-citadel', 'jade-scroll'];
    var v2 = localStorage.getItem('vael-theme-v2');
    var theme;
    if (v2 && valid.indexOf(v2) !== -1) {
      theme = v2;
    } else {
      var legacy = localStorage.getItem('vael-theme');
      theme = legacy === 'jade-citadel' || legacy === 'jade-scroll' ? legacy : 'shades-of-jade';
    }
    var mode = theme === 'jade-scroll' ? 'light' : 'dark';
    document.documentElement.dataset.vaelTheme = theme;
    document.documentElement.dataset.theme = mode;
    if (localStorage.getItem('starlight-theme') !== mode) {
      localStorage.setItem('starlight-theme', mode);
    }
  } catch (_) {}
})();`;

const DARK_EC_TOKEN_MAP = {
  "#7fdbca": "#6ce8a5",
  "#7fdbcaff": "#6ce8a5",
  "#80cbc4": "#9ef4c4",
  "#caece6": "#d9eadf",
  "#cdebf7": "#d9eadf",
  "#b2ccd6": "#bfd6c8",
  "#57eaf1": "#edd082",
  "#31e1eb": "#edd082",
  "#6ae9f0": "#edd082",
  "#78ccf0": "#c2a3fb",
  "#5ca7e4": "#c2a3fb",
  "#5f7e97": "#92b49f",
  "#637777": "#8eb09b",
};

const LIGHT_EC_TOKEN_MAP = {
  "#0c969b": "#0c6b4a",
  "#0c969bff": "#0c6b4a",
  "#57eaf1": "#7c4d00",
  "#31e1eb": "#7c4d00",
  "#cdebf7": "#2f4236",
  "#78ccf0": "#6d28d9",
  "#5ca7e4": "#6d28d9",
  "#5f7e97": "#45594c",
  "#989fb1": "#45594c",
  "#939dbb": "#45594c",
};

export default defineConfig({
  site: "https://vaeljs.com",
  integrations: [
    starlight({
      title: "VaelJS",
      description:
        "VaelJS runs JavaScript and TypeScript for automation, internal apps, and Rust tools. Choose V8 for throughput or QuickJS-NG for a smaller footprint.",
      favicon: "/favicon-32.png",
      head: [
        {
          tag: "link",
          attrs: { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
        },
        {
          tag: "link",
          attrs: { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
        },
        {
          tag: "link",
          attrs: { rel: "icon", type: "image/png", sizes: "128x128", href: "/favicon-128.png" },
        },
        {
          tag: "link",
          attrs: { rel: "icon", type: "image/png", sizes: "256x256", href: "/favicon-256.png" },
        },
        {
          tag: "link",
          attrs: { rel: "apple-touch-icon", sizes: "256x256", href: "/favicon-256.png" },
        },
        {
          tag: "meta",
          attrs: { property: "og:image", content: "https://vaeljs.com/images/vaeljs-og.jpg" },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:card", content: "summary_large_image" },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:image", content: "https://vaeljs.com/images/vaeljs-og.jpg" },
        },
        {
          tag: "script",
          content: themeInitScript,
        },
      ],
      components: {
        Header: "./src/components/Header.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      editLink: {
        baseUrl: "https://github.com/vaelworks/vaeljs-site/edit/dev/",
      },
      social: [
        {
          icon: "github",
          label: "VaelJS on GitHub",
          href: "https://github.com/vaelworks/vaeljs",
        },
      ],
      plugins: [
        starlightBlog({
          title: "VaelJS Blog",
          prefix: "blog",
          navigation: "none",
          authors: {
            x0craft: {
              name: "x0craft",
              title: "VaelJS Maintainer",
              url: "https://github.com/x0craft",
            },
            neotales: {
              name: "Neotales",
              title: "VaelJS Maintainers",
              url: "https://github.com/neotales",
            },
          },
        }),
      ],
      customCss: ["./src/styles/custom.css"],
      expressiveCode: {
        customizeTheme(theme) {
          const isDark = theme.type === "dark";
          const tokenMap = isDark ? DARK_EC_TOKEN_MAP : LIGHT_EC_TOKEN_MAP;
          for (const rule of theme.settings) {
            const fg = rule.settings?.foreground;
            if (typeof fg === "string") {
              const replacement = tokenMap[fg.toLowerCase()];
              if (replacement) {
                rule.settings.foreground = replacement;
              }
            }
          }
          theme.colors["terminal.ansiCyan"] = isDark ? "#6ce8a5" : "#0c6b4a";
          theme.colors["terminal.ansiBrightCyan"] = isDark ? "#9ef4c4" : "#084f36";
          theme.colors["editorLineNumber.foreground"] = isDark ? "#92b49f" : "#45594c";
          theme.colors["editorLineNumber.activeForeground"] = isDark ? "#edd082" : "#7c4d00";
          // Expressive Code otherwise reduces line number contrast to at most 3.6:1.
          theme.styleOverrides.gutterForeground = theme.colors["editorLineNumber.foreground"];
          theme.styleOverrides.gutterBorderColor = isDark ? "#92b49f33" : "#c5bc9f";
          theme.colors["focusBorder"] = isDark ? "#b68e32" : "#9a6700";
          theme.colors["editor.selectionBackground"] = isDark ? "#1e4230" : "#dff0e7";
          theme.styleOverrides.frames = {
            ...theme.styleOverrides.frames,
            tooltipSuccessBackground: isDark ? "#0c6b4a" : "#084f36",
          };
          return theme;
        },
      },
      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Installation", slug: "getting-started/installation" },
            { label: "Quickstart", slug: "getting-started/quickstart" },
            { label: "vjs vs vjs-lite", slug: "getting-started/vjs-vs-vjs-lite" },
            { label: "Playground (Wasm)", link: "/playground/" },
          ],
        },
        {
          label: "CLI & Configuration",
          items: [
            { label: "Commands & Flags", slug: "cli/commands" },
            { label: "vael.jsonc & Workspaces", slug: "cli/vael-jsonc" },
            { label: "npm & Remote Loading", slug: "cli/npm-and-remote" },
          ],
        },
        {
          label: "Guides & Examples",
          items: [
            { label: "Setting up a VaelJS Project", slug: "guides/project-setup" },
            { label: "HTTP Requests & Downloads (vael:fetch)", slug: "guides/fetch-and-downloads" },
            { label: "Subprocesses & File Locks (vael:exec)", slug: "guides/exec-and-processes" },
            { label: "Databases with vael:db", slug: "guides/databases" },
            { label: "Logging & Tracing", slug: "guides/logging-and-tracing" },
            { label: "Testing with vael:test & vael:assert", slug: "guides/testing" },
            { label: "ANSI Terminal Styling & Formatting", slug: "guides/ansi-and-terminal" },
            { label: "SSH Automation, Agents & SFTP", slug: "guides/ssh-automation" },
            { label: "Automation Recipes", slug: "guides/automation" },
            { label: "Go-Style WebApps", slug: "guides/webapps" },
            { label: "Publishing JSR Packages for VaelJS", slug: "guides/jsr-publishing" },
            { label: "Embedding vaeljs-lite", slug: "guides/embedding-vaeljs-lite" },
          ],
        },
        {
          label: "Module Reference",
          items: [
            { label: "Overview", slug: "modules/overview" },
            { label: "Globals (Web, Vael & console)", slug: "modules/globals" },
            {
              label: "vael:* Standard Library (86)",
              collapsed: false,
              items: [
                { label: "vael:age", slug: "modules/vael-age" },
                { label: "vael:amqp", slug: "modules/vael-amqp" },
                { label: "vael:ansi", slug: "modules/vael-ansi" },
                { label: "vael:archive", slug: "modules/vael-archive" },
                { label: "vael:assert", slug: "modules/vael-assert" },
                { label: "vael:chars", slug: "modules/vael-chars" },
                { label: "vael:concurrency", slug: "modules/vael-concurrency" },
                { label: "vael:config", slug: "modules/vael-config" },
                { label: "vael:config/dotenv", slug: "modules/vael-config-dotenv" },
                { label: "vael:config/env", slug: "modules/vael-config-env" },
                { label: "vael:config/json", slug: "modules/vael-config-json" },
                { label: "vael:config/jsonc", slug: "modules/vael-config-jsonc" },
                { label: "vael:config/keepass", slug: "modules/vael-config-keepass" },
                { label: "vael:config/map", slug: "modules/vael-config-map" },
                { label: "vael:config/toml", slug: "modules/vael-config-toml" },
                { label: "vael:config/yaml", slug: "modules/vael-config-yaml" },
                { label: "vael:console", slug: "modules/vael-console" },
                { label: "vael:cron", slug: "modules/vael-cron" },
                { label: "vael:crypto", slug: "modules/vael-crypto" },
                { label: "vael:darwin/keychain", slug: "modules/vael-darwin-keychain" },
                { label: "vael:darwin/launchd", slug: "modules/vael-darwin-launchd" },
                { label: "vael:darwin/plist", slug: "modules/vael-darwin-plist" },
                { label: "vael:db", slug: "modules/vael-db" },
                { label: "vael:db/migrate", slug: "modules/vael-db-migrate" },
                { label: "vael:dotenv", slug: "modules/vael-dotenv" },
                { label: "vael:error", slug: "modules/vael-error" },
                { label: "vael:exec", slug: "modules/vael-exec" },
                { label: "vael:exec/script", slug: "modules/vael-exec-script" },
                ...["sh", "bash", "pwsh", "powershell", "cmd", "python", "uv", "node", "deno", "bun", "go", "dotnet", "ruby"].map((runner) => ({ label: `vael:exec/${runner}`, slug: `modules/vael-exec-${runner}` })),
                { label: "vael:fetch", slug: "modules/vael-fetch" },
                { label: "vael:fmt", slug: "modules/vael-fmt" },
                { label: "vael:fmt/bytes", slug: "modules/vael-fmt-bytes" },
                { label: "vael:fmt/duration", slug: "modules/vael-fmt-duration" },
                { label: "vael:fmt/inspect", slug: "modules/vael-fmt-inspect" },
                { label: "vael:fmt/printf", slug: "modules/vael-fmt-printf" },
                { label: "vael:fmt/strip-ansi-code", slug: "modules/vael-fmt-strip-ansi-code" },
                { label: "vael:freebsd/jails", slug: "modules/vael-freebsd-jails" },
                { label: "vael:freebsd/rc", slug: "modules/vael-freebsd-rc" },
                { label: "vael:fs", slug: "modules/vael-fs" },
                { label: "vael:fs/acl", slug: "modules/vael-fs-acl" },
                { label: "vael:html", slug: "modules/vael-html" },
                { label: "vael:http", slug: "modules/vael-http" },
                { label: "vael:keepass", slug: "modules/vael-keepass" },
                { label: "vael:linux/keyring", slug: "modules/vael-linux-keyring" },
                { label: "vael:linux/libsecret", slug: "modules/vael-linux-libsecret" },
                { label: "vael:linux/mounts", slug: "modules/vael-linux-mounts" },
                { label: "vael:linux/systemd", slug: "modules/vael-linux-systemd" },
                { label: "vael:log", slug: "modules/vael-log" },
                { label: "vael:log/file", slug: "modules/vael-log-file" },
                { label: "vael:log/json", slug: "modules/vael-log-json" },
                { label: "vael:metrics", slug: "modules/vael-metrics" },
                { label: "vael:nats", slug: "modules/vael-nats" },
                { label: "vael:os", slug: "modules/vael-os" },
                { label: "vael:os/dirs", slug: "modules/vael-os-dirs" },
                { label: "vael:os/env", slug: "modules/vael-os-env" },
                { label: "vael:os/keyring", slug: "modules/vael-os-keyring" },
                { label: "vael:os/proc", slug: "modules/vael-os-proc" },
                { label: "vael:os/release", slug: "modules/vael-os-release" },
                { label: "vael:os/service", slug: "modules/vael-os-service" },
                { label: "vael:os/signals", slug: "modules/vael-os-signals" },
                { label: "vael:os/sysinfo", slug: "modules/vael-os-sysinfo" },
                { label: "vael:os/user", slug: "modules/vael-os-user" },
                { label: "vael:otel", slug: "modules/vael-otel" },
                { label: "vael:path", slug: "modules/vael-path" },
                { label: "vael:redis", slug: "modules/vael-redis" },
                { label: "vael:resilience", slug: "modules/vael-resilience" },
                { label: "vael:resilience/http", slug: "modules/vael-resilience-http" },
                { label: "vael:results", slug: "modules/vael-results" },
                { label: "vael:s3", slug: "modules/vael-s3" },
                { label: "vael:slices", slug: "modules/vael-slices" },
                { label: "vael:ssh", slug: "modules/vael-ssh" },
                { label: "vael:stdio", slug: "modules/vael-stdio" },
                { label: "vael:strings", slug: "modules/vael-strings" },
                { label: "vael:template", slug: "modules/vael-template" },
                { label: "vael:test", slug: "modules/vael-test" },
                { label: "vael:trace", slug: "modules/vael-trace" },
                { label: "vael:unix/rlimit", slug: "modules/vael-unix-rlimit" },
                { label: "vael:unix/signals", slug: "modules/vael-unix-signals" },
                { label: "vael:unix/user", slug: "modules/vael-unix-user" },
                { label: "vael:uuid", slug: "modules/vael-uuid" },
                { label: "vael:uuid/v4", slug: "modules/vael-uuid-v4" },
                { label: "vael:uuid/v7", slug: "modules/vael-uuid-v7" },
                { label: "vael:win32/accounts", slug: "modules/vael-win32-accounts" },
                { label: "vael:win32/cred", slug: "modules/vael-win32-cred" },
                { label: "vael:win32/env", slug: "modules/vael-win32-env" },
                { label: "vael:win32/pe", slug: "modules/vael-win32-pe" },
                { label: "vael:win32/registry", slug: "modules/vael-win32-registry" },
                { label: "vael:win32/scheduler", slug: "modules/vael-win32-scheduler" },
                { label: "vael:win32/service", slug: "modules/vael-win32-service" },
                { label: "vael:win32/shortcut", slug: "modules/vael-win32-shortcut" },
              ],
            },
            {
              label: "node:* Compatibility (54)",
              collapsed: true,
              items: [
                { label: "node:assert", slug: "modules/node-assert" },
                { label: "node:assert/strict", slug: "modules/node-assert-strict" },
                { label: "node:async_hooks", slug: "modules/node-async-hooks" },
                { label: "node:buffer", slug: "modules/node-buffer" },
                { label: "node:child_process", slug: "modules/node-child-process" },
                { label: "node:console", slug: "modules/node-console" },
                { label: "node:constants", slug: "modules/node-constants" },
                { label: "node:crypto", slug: "modules/node-crypto" },
                { label: "node:dgram", slug: "modules/node-dgram" },
                { label: "node:diagnostics_channel", slug: "modules/node-diagnostics-channel" },
                { label: "node:dns", slug: "modules/node-dns" },
                { label: "node:dns/promises", slug: "modules/node-dns-promises" },
                { label: "node:events", slug: "modules/node-events" },
                { label: "node:ffi", slug: "modules/node-ffi" },
                { label: "node:fs", slug: "modules/node-fs" },
                { label: "node:fs/promises", slug: "modules/node-fs-promises" },
                { label: "node:http", slug: "modules/node-http" },
                { label: "node:http2", slug: "modules/node-http2" },
                { label: "node:https", slug: "modules/node-https" },
                { label: "node:module", slug: "modules/node-module" },
                { label: "node:net", slug: "modules/node-net" },
                { label: "node:os", slug: "modules/node-os" },
                { label: "node:path", slug: "modules/node-path" },
                { label: "node:path/posix", slug: "modules/node-path-posix" },
                { label: "node:path/win32", slug: "modules/node-path-win32" },
                { label: "node:perf_hooks", slug: "modules/node-perf-hooks" },
                { label: "node:process", slug: "modules/node-process" },
                { label: "node:punycode", slug: "modules/node-punycode" },
                { label: "node:querystring", slug: "modules/node-querystring" },
                { label: "node:quic", slug: "modules/node-quic" },
                { label: "node:readline", slug: "modules/node-readline" },
                { label: "node:readline/promises", slug: "modules/node-readline-promises" },
                { label: "node:repl", slug: "modules/node-repl" },
                { label: "node:sea", slug: "modules/node-sea" },
                { label: "node:sqlite", slug: "modules/node-sqlite" },
                { label: "node:stream", slug: "modules/node-stream" },
                { label: "node:stream/consumers", slug: "modules/node-stream-consumers" },
                { label: "node:stream/promises", slug: "modules/node-stream-promises" },
                { label: "node:stream/web", slug: "modules/node-stream-web" },
                { label: "node:string_decoder", slug: "modules/node-string-decoder" },
                { label: "node:sys", slug: "modules/node-sys" },
                { label: "node:test", slug: "modules/node-test" },
                { label: "node:test/reporters", slug: "modules/node-test-reporters" },
                { label: "node:timers", slug: "modules/node-timers" },
                { label: "node:timers/promises", slug: "modules/node-timers-promises" },
                { label: "node:tls", slug: "modules/node-tls" },
                { label: "node:tty", slug: "modules/node-tty" },
                { label: "node:url", slug: "modules/node-url" },
                { label: "node:util", slug: "modules/node-util" },
                { label: "node:util/types", slug: "modules/node-util-types" },
                { label: "node:v8", slug: "modules/node-v8" },
                { label: "node:vm", slug: "modules/node-vm" },
                { label: "node:worker_threads", slug: "modules/node-worker-threads" },
                { label: "node:zlib", slug: "modules/node-zlib" },
              ],
            },
          ],
        },
        {
          label: "Roadmap",
          items: [
            { label: "Public Roadmap", slug: "roadmap" },
            { label: "Proposed Modules & API Contracts", slug: "roadmap/proposed-modules" },
          ],
        },
        {
          label: "Architecture Specs",
          items: [
            { label: "Node.js Compatibility Matrix", slug: "architecture/node-compat-matrix" },
            { label: "Validation, QA & Security Gates", slug: "architecture/validation-and-security" },
            { label: "Database API (vaeljs-dbapi)", slug: "architecture/db-api" },
            { label: "ESM & npm Resolution", slug: "architecture/esm-and-npm" },
            { label: "vael.jsonc Manifest Spec", slug: "architecture/vael-jsonc-spec" },
            { label: "Interactive Playground", slug: "architecture/playground" },
          ],
        },
      ],
    }),
  ],
});
