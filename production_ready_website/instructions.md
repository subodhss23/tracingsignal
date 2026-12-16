# Tracing Signal — Production Package Instructions

This folder is the deployable package for **https://tracingsignal.com/** on Cloudflare Workers Static Assets. It is self-contained: everything the site needs is inside `public/`.

- **Cloudflare Worker name:** `black-scene-819f` (kept from the existing setup so the `tracingsignal.com` custom-domain binding stays intact)
- **Domain:** `tracingsignal.com` (already in Cloudflare; no new domain or paid service needed)
- **Hosting cost:** $0 — static asset requests on Workers Free plan
- **SEO / AI files included:** optimized metadata + JSON-LD, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, manifest, `_headers`
- **404 handling:** branded `public/404.html`; `wrangler.jsonc` sets `assets.not_found_handling: "404-page"` so unknown paths return a real HTTP 404 page (no SPA soft-404)
- **Security headers:** `public/_headers` sets CSP, HSTS, frame denial, nosniff, referrer/permissions policy, COOP/CORP and cache rules; full audit in the repository's `security.md`
- **Build:** `public/` is the committed Vite build output and Cloudflare deploy directory; the source project is the parent directory.

> **Auto-deploy status:** This folder is the committed deploy directory for the Cloudflare-linked `main` branch. Root `wrangler.jsonc` points at `./production_ready_website/public`; pushes to `main` auto-deploy via Cloudflare Workers Builds for worker `black-scene-819f`.

## 1. Local preview

No build step is needed to preview this package:

```bash
cd production_ready_website
python3 -m http.server 8080 --directory public
# open http://localhost:8080/
```

For local preview of the branded 404 page, use `npx vite preview` from the repository root (Vite `appType: mpa` + local plugin serve `404.html` with HTTP 404); plain Python `http.server` shows its own default 404 text.

Or use the full source project for development:

```bash
cd ..                      # repository root (clients/tracingsignal)
npm install
npm run dev                # http://localhost:5173/
npm run build              # tsc + vite build directly into production_ready_website/public/
```

## 2. Deploy to Cloudflare (after approval only)

### Option A — deploy this package (recommended)

```bash
npx wrangler login         # opens browser once; owner must authenticate
cd production_ready_website
WRANGLER_SEND_METRICS=false npx wrangler deploy
```

`wrangler.jsonc` in this folder points at `./public` and names the worker `black-scene-819f`. Dry-run validation was already run successfully from this folder with Wrangler 4.173.1:

```bash
WRANGLER_SEND_METRICS=false npx wrangler deploy --dry-run
```

### Option B — deploy from the source root

The repository root `wrangler.jsonc` points at `./production_ready_website/public` and uses the same worker name. Root `npm run deploy` runs the build/sync first and then `npx wrangler deploy`.

```bash
cd ..                      # repository root
npm ci
npm run build
npx wrangler login
WRANGLER_SEND_METRICS=false npx wrangler deploy
```

### Verify the domain

After deploying, open Cloudflare dashboard → **Workers & Pages → black-scene-819f → Settings → Domains & Routes** and confirm `tracingsignal.com` is still listed and active. Do not create a new worker name or move the custom domain away from `black-scene-819f` unless you intentionally want to change the existing binding.

Expected live checks:

- https://tracingsignal.com/ returns the new hero, preloader waveform and footer motion toggle.
- https://tracingsignal.com/robots.txt, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/og-image.png`, `/404.html` resolve.
- https://tracingsignal.com/this-page-does-not-exist returns HTTP 404 with the branded “Signal lost” page (not a 200 redirect to the home page).
- No console errors in browser dev tools.

## 3. Automatic Cloudflare deployment on GitHub main

The worker `black-scene-819f` is connected to `subodhss23/tracingsignal` via Cloudflare Workers Builds:

1. Cloudflare watches the production branch (`main`).
2. On push, Workers Builds runs the configured **Build command** (if set) and then the **Deploy command** (default `npx wrangler deploy`).
3. Wrangler reads root `wrangler.jsonc` → `assets.directory: "./production_ready_website/public"` and uploads the built site, including the branded `404.html` (`not_found_handling: "404-page"`).

Two supported configurations:

- **No build command in Cloudflare (original plain-HTML setup):** works because `production_ready_website/public/` is committed and updated by `npm run build` before you commit. Pushing to `main` immediately deploys the committed build.
- **Build command `npm run build` in Cloudflare (recommended for source rebuilds):** pushes to `main` run `tsc --noEmit && vite build` (Vite writes directly into `production_ready_website/public/` with `emptyOutDir: true`) and then `npx wrangler deploy`, so changes under `src/`, `index.html` or `public/` rebuild fresh on Cloudflare.

Check the Cloudflare dashboard → Workers & Pages → `black-scene-819f` → Settings → Builds to confirm Production branch `main`, build command (`npm run build` recommended or blank), deploy command `npx wrangler deploy`, root directory `/`.

### Rebuilding locally before pushing

```bash
cd ..                      # repository root
npm install                # first time only
npm run build              # tsc + vite build directly into production_ready_website/public/
git add -A                 # review status; do not stage unrelated local deletions
git commit -m "Update site"
git push origin main       # Cloudflare auto-deploys
```

`npm run build` writes the production build directly into `production_ready_website/public/` (Vite `build.outDir` with `emptyOutDir: true`), replacing the previous output. Do not hand-edit files inside `production_ready_website/public/`; edit `src/`, `public/` or `index.html` at the repo root and rebuild. The owner-maintained `public/llms.txt` and `public/llms-full.txt` are copied verbatim by Vite (hashes stay identical), so do not edit them manually in the build output. `public/_headers` is copied into the build and sets security headers plus immutable caching for hashed `/assets/*` and `/fonts/*`.

## 4. Updating content

- **Service copy, ticker lines, 4-week steps:** edit `src/data/site.ts`.
- **Section copy and layout:** edit the matching component in `src/components/`.
- **Hero/Distance canvas behavior:** edit `src/hooks/useHeroSignal.ts` and `src/hooks/useDistanceScene.ts`.
- **Design tokens and styles:** edit `src/styles/` (`base.css`, `shell.css`, `hero.css`, `sections.css`, `studio.css`, and responsive files).
- **Metadata, JSON-LD, no-JS fallback:** edit `index.html`.
- **Static files (robots, sitemap, llms.txt, llms-full.txt, 404.html, favicons, OG image, fonts):** edit `public/`.
- **SEO metadata and JSON-LD:** edit the head in `index.html`; keep keywords factual and in metadata/structured data/llms files + natural visible copy. Do not add hidden keyword text blocks.
- **After any change:** `npm run build` (writes directly into `production_ready_website/public/`), rerun local checks, commit source + built production folder, push to `main` (Cloudflare auto-deploys) — or run `npx wrangler deploy` manually after login.

## 5. Rollback

- **Cloudflare dashboard:** Workers & Pages → `black-scene-819f` → Deployments → choose the previous deployment → Rollback.
- **Wrangler:** `npx wrangler deployments list` then `npx wrangler rollback` to return to the prior version.
- **Source rollback:** use Cloudflare deployment rollback first. If you ever need the original pre-refactor single-file site, it is available in Git history at commit `52e1e66` (the `legacy/` folder was removed from the working tree): restore `public/index.html` from that commit into `production_ready_website/public/index.html` and deploy. For recent changes, check out the previous commit/tag, run `npm run build`, and push to `main`.

## 6. What is in this package

```text
production_ready_website/
├── public/
│   ├── index.html                 # built app shell with metadata, JSON-LD, no-JS fallback
│   ├── assets/                    # hashed CSS + JS bundles
│   ├── fonts/                     # 2 self-hosted woff2 subsets + LICENSE.txt
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── llms-full.txt
│   ├── 404.html                   # branded 404 (noindex, follow)
│   └── _headers                   # security + cache headers
├── wrangler.jsonc                 # assets ./public + not_found_handling: 404-page
├── .gitignore                     # local .wrangler/env/logs/deps
└── instructions.md
```

## 6.5 Before every push to GitHub — clean & optimize

Do this before every push to `main`; Cloudflare auto-deploys each push:

- Remove local cache/build leftovers if present: `.vite/`, `.wrangler/`, `dist/`, `legacy/`. Never commit `node_modules/`, logs, `.DS_Store` or `.env*`.
- Run `npm run build` from the repository root. Vite writes a fresh build directly into `production_ready_website/public/` and clears stale hashed assets automatically.
- Verify `production_ready_website/public/` has only the deploy files: `index.html`, `404.html`, `assets/`, `fonts/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `site.webmanifest`, icons/OG image and `_headers`.
- Never hand-edit or delete the owner-maintained `public/llms.txt` / `public/llms-full.txt` source files; let the build copy them verbatim.
- Review `git status --short` and stage only source, docs and the rebuilt `production_ready_website/public/` output. Leave unrelated local deletions/caches unstaged.
- Run `npm run typecheck` and a quick `npm run preview` check, then commit and push to `main` (or deploy manually with `npx wrangler deploy`).

## 7. Guardrails

- Never commit `.env`, API tokens or Cloudflare credentials.
- Do not add analytics, cookie banners or third-party scripts without the owner's approval.
- Keep the site single-page unless the owner supplies real proof content and requests new pages; do not invent case studies, team bios, testimonials or articles.
- Do not add hidden keyword text to the page (search-spam risk); keep target terms in metadata, JSON-LD, robots/sitemap, llms files and natural visible copy.
- If fonts or new assets are added, keep the OFL license notes and check the `_headers` cache rules.
- Run `production_ready_website` preview + the owner's approval gate before every production deploy.
