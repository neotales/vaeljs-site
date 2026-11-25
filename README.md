# vaeljs.com (`vaeljs-site`)

Marketing, documentation, blog, public roadmap, and technical architecture site for [VaelJS](https://github.com/neotales/vaeljs) (`vjs` + `vjs-lite`), built with Astro and Starlight.

## Prerequisites

- [Bun](https://bun.sh/) (v1.4+)
- Optional for Cloudflare deployment: a Cloudflare account (`wrangler login` or `CLOUDFLARE_API_TOKEN`)

## Local Development & Verification

```sh
# Install dependencies
bun install

# Start the local Astro dev server
bun run dev

# Type-check Astro, Starlight, and content collections
bun run check

# Build the production static site into ./dist
bun run build

# Preview the built static site locally
bun run preview
```

## Cloudflare Deployment ($0/mo Free Tier)

`vaeljs.com` is a static site by default and runs on Cloudflare's **$0/mo Free tier**:

### Option A: Cloudflare Workers Static Assets (`wrangler`)

Configured via [`wrangler.jsonc`](./wrangler.jsonc) (`assets.directory = "./dist"`, `not_found_handling = "404-page"`). Static asset requests on Workers Static Assets are free and unlimited on the Free plan.

```sh
# Build ./dist and preview inside the local Wrangler runtime
bun run build
bun run preview:cf

# Deploy ./dist to Cloudflare Workers Static Assets
bun run deploy
```

### Option B: Cloudflare Pages (Git Integration)

Connect the `neotales/vaeljs-site` repository in Cloudflare Pages:

- **Build command:** `bun run build`
- **Build output directory:** `dist`
- **Production branch:** `main` (or preview deployments from `dev`)
