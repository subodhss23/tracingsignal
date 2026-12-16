# Tracing Signal

Single-page studio website for **Tracing Signal** — identity, systems, and AI leverage for the next era.

- **Live:** [tracingsignal.com](https://tracingsignal.com/)
- **Owner:** Subodh (`subodhss23`)
- **Cloudflare:** worker `black-scene-819f`; pushes to `main` auto-deploy the committed `production_ready_website/public/` folder through Workers Builds.
- **Local preview:** `npm install && npm run dev` → http://localhost:5173/

## Stack

- **Vite 8.4.4 + React 19.3.1 + TypeScript 7.0.2** — typed components, hooks and one data module; no CSS framework.
- **Canvas 2D + CSS** — hand-built signal scenes and motion; no animation libraries, analytics or third-party scripts.
- **Fonts** — self-hosted Latin woff2 subsets: Host Grotesk (variable 300–600) and Instrument Serif italic, with preloads and OFL license.
- **Hosting** — Cloudflare Workers Static Assets, `$0`, existing `tracingsignal.com` custom domain.

## Quick start

Requires Node 20.19+ (tested on Node 26.7).

```bash
npm install
npm run dev        # local development at http://localhost:5173/
npm run build      # TypeScript check + production build into production_ready_website/public/
npm run preview    # preview the production build
npm run typecheck  # TypeScript only
```

`vite.config.ts` sets `build.outDir: 'production_ready_website/public'` with `emptyOutDir: true`, so builds go straight into the deploy folder and stale assets are removed automatically.

## What is included

- **Original single-page narrative and art direction** — Systems → Gap → Leverage, existing copy only; no invented case studies, bios, testimonials, pricing or extra routes.
- **Studio interactions** — counting preloader with straight progress line, interactive hero signal (reticle, shock ellipses, live `TRACE` HUD), chapter rail, damped scroll-reactive ticker, capability accordion with description + tags, scroll-mapped process dial, Distance lock-on with “Becoming.” on desktop/mobile + tap ripples, illuminated manifesto, magnetic email CTA, copy-email feedback, outlined footer wordmark and persistent Pause/Resume motion toggle.
- **Accessibility** — WCAG 2.2 AA contrast floor, keyboard controls, visible focus, reduced-motion static experience, manual motion pause, semantic landmarks and a styled no-JS fallback. Last local QA: **43/43 checks**, axe-core **0 violations** desktop + mobile, no horizontal overflow at 360–1440 px.
- **SEO / AI search** — optimized title/description/OG/Twitter + geo meta, expanded `ProfessionalService` + `WebSite` JSON-LD (`areaServed`, `knowsAbout`, five-service `hasOfferCatalog`), `robots.txt` allowing AI crawlers, `sitemap.xml`, `llms.txt`, `llms-full.txt`, manifest and `_headers`. No hidden keyword text.
- **404 handling** — branded `public/404.html` (`noindex, follow`); Vite `appType: 'mpa'` + local plugin serve it with HTTP 404, and Cloudflare uses `not_found_handling: "404-page"` (no SPA soft-404s).
- **Security** — CSP, HSTS, frame denial, nosniff, referrer/permissions policy, COOP/CORP and immutable asset caching via `public/_headers`; no cookies, trackers, third-party scripts or backend; `npm audit` 0 vulnerabilities. See [`security.md`](security.md).
- **Payload** — about 80 KB gzip JS, 8.8 KB gzip CSS, 3 KB gzip HTML and 36 KB woff2 fonts; DPR capped at 2; canvases pause offscreen/hidden/motion-paused.

## Project structure

```text
tracingsignal/
├── index.html                    # entry: metadata, JSON-LD, font preloads, no-JS fallback
├── src/
│   ├── main.tsx, App.tsx
│   ├── components/               # Preloader, Header, Chapters, Hero, Ticker, Premise,
│   │                             # Capabilities, Distance, Method, Manifesto, Contact, Footer
│   ├── hooks/                    # hero signal, distance scene, manifesto, scroll chrome,
│   │                             # reveal, California clock, magnetic CTA
│   ├── data/site.ts, lib/motion.ts
│   └── styles/                   # fonts, base, shell, hero, sections, studio + responsive
├── public/
│   ├── 404.html, robots.txt, sitemap.xml, llms.txt, llms-full.txt, _headers
│   ├── favicon.svg, apple-touch-icon.png, og-image.png, site.webmanifest
│   └── fonts/                    # 2 woff2 subsets + LICENSE.txt
├── production_ready_website/
│   ├── public/                   # Vite build output = committed Cloudflare deploy directory
│   ├── wrangler.jsonc            # worker black-scene-819f, assets ./public, 404-page
│   ├── instructions.md           # deploy, domain, update and rollback details
│   └── .gitignore
├── package.json, tsconfig.json, vite.config.ts, wrangler.jsonc
├── brief.md, content.md, research.md, strategy.md, design-manifest.json
├── design-review.md, qa-report.json, summary.txt
└── .gitignore
```

> **Protected files:** `public/llms.txt` and `public/llms-full.txt` are owner-maintained. Do not edit or delete them in `public/` or in build output; Vite copies them verbatim into `production_ready_website/public/`.

## Cloudflare auto-deploy (`main` → tracingsignal.com)

- Root `wrangler.jsonc` points `assets.directory` at `./production_ready_website/public` with `not_found_handling: "404-page"`.
- **Blank Cloudflare build command:** pushing to `main` deploys the committed `production_ready_website/public/` directly with `npx wrangler deploy`.
- **Build command `npm run build` (recommended):** each push rebuilds from source into `production_ready_website/public/` before `npx wrangler deploy`. Both modes work.
- Recommended Workers Builds settings: repo `subodhss23/tracingsignal`, branch `main`, root `/`, build command `npm run build`, deploy command `npx wrangler deploy`.
- Manual options after `npx wrangler login`: `npm run deploy` from the repo root, or `cd production_ready_website && npx wrangler deploy`.

Full deploy, domain, update and rollback steps: [`production_ready_website/instructions.md`](production_ready_website/instructions.md).

## Before every push to GitHub — clean & optimize checklist

Do this before every push to `main`; each push triggers a Cloudflare deploy.

- [ ] Remove local caches/build leftovers if present: `.vite/`, `.wrangler/`, `dist/`, `legacy/`. Never commit `node_modules/`, logs, `.DS_Store` or `.env*` (all covered by `.gitignore`).
- [ ] Run `npm run build` so the production build is fresh and stale hashed assets are gone.
- [ ] Confirm `production_ready_website/public/` contains only deploy files: `index.html`, `404.html`, `assets/`, `fonts/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `site.webmanifest`, icons/OG image and `_headers`.
- [ ] Do not edit, replace or delete the owner-maintained `public/llms.txt` / `public/llms-full.txt`; let Vite copy them verbatim.
- [ ] Review `git status --short`; stage only source, docs and the rebuilt `production_ready_website/public/`. Leave unrelated local deletions/caches unstaged.
- [ ] Run `npm audit`, `npm run typecheck` and a quick `npm run preview`; then commit and push.

```bash
rm -rf .vite .wrangler dist legacy     # clean local leftovers if present
npm run build                          # fresh build -> production_ready_website/public/
npm audit                              # dependency security check
npm run typecheck
git status --short                     # review before staging
git add <files>                        # source/docs + production_ready_website/public
git commit -m "Describe the change"
git push origin main                   # Cloudflare auto-deploys
```

## More detail

- [`security.md`](security.md) — security audit, OWASP Top 10 mapping, headers/CSP and owner checklist.
- [`qa-report.json`](qa-report.json) — automated checks, accessibility, SEO, build and production evidence.
- [`design-review.md`](design-review.md) — design critique, scores and fixes.
- [`summary.txt`](summary.txt) — full project summary and next steps.
- [`content.md`](content.md), [`strategy.md`](strategy.md), [`design-manifest.json`](design-manifest.json) — copy source of truth, design system and structured DNA.

## Credits

Fonts: Host Grotesk and Instrument Serif via Google Fonts under the SIL Open Font License 1.1 (`public/fonts/LICENSE.txt`). Original Tracing Signal site by Subodh; refactor, studio layer and documentation built in this repository. No third-party photography or stock imagery; visuals are code-drawn.
