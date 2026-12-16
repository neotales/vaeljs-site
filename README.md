# vaeljs.com (`vaeljs-site`)

Marketing, documentation, blog, public roadmap, and technical architecture site for [VaelJS](https://github.com/vaelworks/vaeljs) (`vjs` + `vjs-lite`), built with Astro and Starlight.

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

# Verify the shipped Wasm artifact, all 8 presets, and the docs viewer
bun scripts/verify-playground-presets.mjs

# Preview the built static site locally
bun run preview
```

To refresh API pages and the playground docs index from a sibling VaelJS checkout:

```sh
VAELJS_DTS_DIR=../vaeljs/vaeljs-dts/types bun run generate:api
```

The generator does not rebuild Wasm. Validate the existing artifact with the preset verifier after regeneration.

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

### Production automation

Pushes to `dev` run [CI](.github/workflows/ci.yml) and [Deploy](.github/workflows/deploy.yml).
Both check, build, and verify the playground. Deploy then publishes the bundle to Cloudflare Workers
and checks the live home, playground, and modules overview routes. Workflow credentials are managed
in GitHub, not this repository.
