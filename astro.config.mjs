import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightBlog from "starlight-blog";

const themeInitScript = `(() => {
  try {
    var valid = ['osaka-jade', 'jade-citadel', 'jade-scroll', 'shades-of-jade'];
    var saved = localStorage.getItem('vael-theme');
    var theme = saved && valid.indexOf(saved) !== -1 ? saved : 'osaka-jade';
    var mode = theme === 'jade-scroll' ? 'light' : 'dark';
    document.documentElement.dataset.vaelTheme = theme;
    document.documentElement.dataset.theme = mode;
    localStorage.setItem('starlight-theme', mode);
  } catch (_) {}
})();`;

export default defineConfig({
  site: "https://vaeljs.com",
  integrations: [
    starlight({
      title: "VaelJS",
      description:
        "One runtime, two engines: vjs (V8) and vjs-lite (QuickJS) — fast, secure JavaScript & TypeScript runtimes for automation, Go-style webapps, and Rust embedding.",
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
        SiteTitle: "./src/components/SiteTitle.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      editLink: {
        baseUrl: "https://github.com/neotales/vaeljs-site/edit/dev/",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/neotales/vaeljs",
        },
      ],
      plugins: [
        starlightBlog({
          title: "VaelJS Blog",
          prefix: "blog",
          navigation: "none",
          authors: {
            neotales: {
              name: "Neotales",
              title: "VaelJS Maintainers",
              url: "https://github.com/neotales",
            },
          },
        }),
      ],
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Installation", slug: "getting-started/installation" },
            { label: "Quickstart", slug: "getting-started/quickstart" },
            { label: "vjs vs vjs-lite", slug: "getting-started/vjs-vs-vjs-lite" },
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
            { label: "Automation Recipes", slug: "guides/automation" },
            { label: "SSH Automation, Agents & File Transfer", slug: "guides/ssh-automation" },
            { label: "ANSI Colors & Terminal Output", slug: "guides/ansi-and-terminal" },
            { label: "Go-Style WebApps", slug: "guides/webapps" },
            { label: "Embedding vaeljs-lite", slug: "guides/embedding-vaeljs-lite" },
          ],
        },
        {
          label: "Module Reference",
          items: [
            { label: "Overview", slug: "modules/overview" },
            { label: "Globals (Vael & console)", slug: "modules/globals" },
            {
              label: "vael:* Standard Library",
              collapsed: false,
              items: [
                { label: "vael:age", slug: "modules/vael-age" },
                { label: "vael:assert", slug: "modules/vael-assert" },
                { label: "vael:chars", slug: "modules/vael-chars" },
                { label: "vael:console", slug: "modules/vael-console" },
                { label: "vael:cron", slug: "modules/vael-cron" },
                { label: "vael:crypto", slug: "modules/vael-crypto" },
                { label: "vael:db", slug: "modules/vael-db" },
                { label: "vael:fs", slug: "modules/vael-fs" },
                { label: "vael:http", slug: "modules/vael-http" },
                { label: "vael:os", slug: "modules/vael-os" },
                { label: "vael:path", slug: "modules/vael-path" },
                { label: "vael:slices", slug: "modules/vael-slices" },
                { label: "vael:ssh", slug: "modules/vael-ssh" },
                { label: "vael:stdio", slug: "modules/vael-stdio" },
                { label: "vael:strings", slug: "modules/vael-strings" },
                { label: "vael:template", slug: "modules/vael-template" },
                { label: "vael:test", slug: "modules/vael-test" },
                { label: "vael:uuid", slug: "modules/vael-uuid" },
                { label: "vael:uuid/v4", slug: "modules/vael-uuid-v4" },
                { label: "vael:uuid/v7", slug: "modules/vael-uuid-v7" },
              ],
            },
            {
              label: "node:* Compatibility",
              collapsed: true,
              items: [
                { label: "node:buffer", slug: "modules/node-buffer" },
                { label: "node:child_process", slug: "modules/node-child-process" },
                { label: "node:crypto", slug: "modules/node-crypto" },
                { label: "node:fs", slug: "modules/node-fs" },
                { label: "node:fs/promises", slug: "modules/node-fs-promises" },
                { label: "node:os", slug: "modules/node-os" },
                { label: "node:path", slug: "modules/node-path" },
                { label: "node:path/posix", slug: "modules/node-path-posix" },
                { label: "node:path/win32", slug: "modules/node-path-win32" },
                { label: "node:process", slug: "modules/node-process" },
                { label: "node:url", slug: "modules/node-url" },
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
