# Tracing Signal

Flagship single-page studio website for **Tracing Signal** — identity, systems, and AI leverage for the next era.

- **Live domain:** [tracingsignal.com](https://tracingsignal.com/)
- **Client / owner:** Subodh (`subodhss23` on GitHub)
- **Tier:** Studio (owner-requested studio-level motion, interaction and engineering)
- **Status:** Complete on the Cloudflare-linked `main` repository. Root `wrangler.jsonc` deploys the committed `production_ready_website/public` folder so pushes to `main` auto-deploy via Cloudflare Workers Builds (worker `black-scene-819f`).
- **Preview locally:** `npm install && npm run dev` → http://localhost:5173/

## What this is

The original site was one 92 KB `public/index.html` with ~41 KB of inline CSS and ~31 KB of inline JavaScript. It is now a typed Vite + React single-page application with the same one-page pull-scroll narrative (Systems → Gap → Leverage), the same copy, and the same visual identity — plus studio-level motion, interaction and production packaging.

The original pre-refactor single file is no longer in the working tree (the `legacy/` folder was removed); it remains available in Git history at commit `52e1e66` if ever needed for reference or rollback. Nothing was invented: there are no case studies, team bios, testimonials, articles, pricing, or extra routes. The site is one page, as requested.

## Quick start

Requirements: Node 20.19+ (tested on Node 26.7) and npm.

```bash
npm install
npm run dev       # local development at http://localhost:5173/
npm run build     # type-check + Vite build straight into production_ready_website/public/
npm run preview   # serve the production build at http://localhost:4173/
npm run typecheck # TypeScript only
```

`production_ready_website/public/` is the built, self-contained site for Cloudflare. To preview it without Vite:

```bash
python3 -m http.server 8080 --directory production_ready_website/public
```

## Stack

- **Vite 8 + React 19 + TypeScript 7** — component structure, typed data, no CSS framework so the bespoke design system stays intact.
- **Canvas 2D** — hero signal and the Distance scene; DPR capped at 2, paused offscreen/hidden/motion-paused, static frames under reduced motion.
- **CSS** — self-hosted fonts (`Host Grotesk`, `Instrument Serif`), original tokens, reveal and studio layers, responsive rules.
- **No runtime services, database, analytics or third-party scripts.**
- **Cloudflare Workers Static Assets** — worker `black-scene-819f`, `$0` hosting, existing `tracingsignal.com` custom-domain binding preserved.

## Project structure

```text
tracingsignal/
├── index.html                       # Vite entry: metadata, JSON-LD, font preloads, no-JS fallback
├── package.json
├── tsconfig.json
├── vite.config.ts
├── wrangler.jsonc                   # root deploy config (assets: ./production_ready_website/public, 404-page)
├── src/
│   ├── main.tsx                     # React root + motion preference init
│   ├── App.tsx                      # page composition + global hooks
│   ├── components/
│   │   ├── Preloader.tsx            # counting curtain + straight progress line
│   │   ├── Header.tsx               # fixed nav + magnetic CTA
│   │   ├── Chapters.tsx             # fixed chapter rail (desktop)
│   │   ├── Hero.tsx                 # headline + signal stage + HUD
│   │   ├── Ticker.tsx               # scroll-reactive kinetic marquee
│   │   ├── Premise.tsx              # 01 The shift
│   │   ├── Capabilities.tsx         # 02 The architecture accordion
│   │   ├── Distance.tsx             # 03 The gap sticky scroll scene
│   │   ├── Method.tsx               # 04 The leverage: steps + process dial
│   │   ├── Manifesto.tsx            # illuminated note
│   │   ├── Contact.tsx              # email CTA, copy-email, California clock
│   │   └── Footer.tsx               # nav, signal, wordmark, motion toggle
│   ├── hooks/
│   │   ├── useHeroSignal.ts         # hero canvas: reticle, ripple, shock ellipses, HUD
│   │   ├── useDistanceScene.ts      # sticky scene, lock-on visuals, pause handling
│   │   ├── useManifestoScene.ts     # scroll-linked word illumination
│   │   ├── useScrollChrome.ts       # nav theme, progress bar, hero parallax
│   │   ├── useReveal.ts             # intersection reveals (attribute-backed)
│   │   ├── useCaliforniaClock.ts    # live America/Los_Angeles clock
│   │   └── useMagnetic.ts           # magnetic CTA pull
│   ├── data/site.ts                 # capabilities, ticker, steps (all copy in one place)
│   ├── lib/motion.ts                # persisted pause-motion state + subscribers
│   └── styles/
│       ├── fonts.css, base.css, shell.css, hero.css, sections.css
│       ├── studio.css               # chapter rail, capability reveals, dial, contact, footer
│       ├── responsive.css           # original breakpoints (dead traces rules removed)
│       └── studio-responsive.css    # studio layer breakpoints + reduced motion
├── public/
│   ├── favicon.svg, apple-touch-icon.png, og-image.png, site.webmanifest
│   ├── 404.html, robots.txt, sitemap.xml, llms.txt, llms-full.txt, _headers
│   └── fonts/                       # 2 self-hosted woff2 subsets (Host Grotesk, Instrument Serif italic) + LICENSE.txt
├── production_ready_website/
│   ├── public/                      # Vite build output = committed Cloudflare deploy directory
│   ├── wrangler.jsonc               # worker black-scene-819f, assets: ./public, 404-page handling
│   ├── .gitignore                   # ignores local .wrangler, env, logs, node_modules
│   └── instructions.md              # deploy, domain, update and rollback steps
├── brief.md, content.md, research.md, strategy.md
├── design-manifest.json, design-review.md, qa-report.json, summary.txt
└── .gitignore
```

## Studio layer (what was added beyond the refactor)

Kept from the original: exact palette, type pairing, grain, preloader count, hero line reveals, live signal canvas, ticker, premise lines, accordion, sticky Distance canvas, four-week steps, manifesto word illumination, contact, nav theme/scroll progress, California clock, reduced-motion handling.

Added or elevated for studio-level craft:

- **Preloader**: counting curtain with the original straight progress line and orange marker (curved waveform trace removed per owner feedback).
- **Hero signal stage**: tuning reticle and locked point following the pointer, click shock ellipses, live `TRACE` HUD value.
- **Chapter rail** (≥1200 px): active chapter tracking, theme switching on dark chapters, hover/focus labels, keyboard links.
- **Kinetic ticker**: drifts at rest with a gentle, heavily damped forward boost from scrolling (no reversal or snapping while scrolling), pauses on hover and honors the motion toggle.
- **Capability accordion**: original two-column detail layout (description left, tags right) with staggered tag reveal on open and line-mask heading; capability diagrams/plates were removed per owner feedback, so no SVGs, canvases or images appear inside the service detail.
- **Process dial**: scroll-mapped active step (01→04) with an orbiting marker, center week numeral, and row highlight; step reveals are attribute-backed so state updates never hide content.
- **Distance lock-on**: converging brackets, pulse rings and a radial halo behind a transform-linked “Becoming.” reveal — now active on mobile and tablet as well as desktop, with pointer and tap ripples on the trace (reduced motion keeps the static 88% panel).
- **Mobile balance**: compact mobile hero rhythm moves the headline/copy slightly lower and pulls the signal stage closer so the first screen reads evenly; ticker and the next chapter peek below the fold.
- **Manifesto**: scroll-linked word illumination with lift; contrast floor kept readable at all times.
- **Contact**: magnetic email CTA, copy-email button with clipboard feedback and an `aria-live` status.
- **Footer**: full index, signal/email/local time, original “Identity. Systems. Intelligence. / California, Worldwide.” tagline, back-to-top, monumental outlined wordmark, and an accessible **Pause / Resume motion** control (persisted in `localStorage`, freezes ticker, scroll-independent canvas loops and CSS animations).
- **Removed by owner request**: custom cursor ring (native cursor restored), blue AI Native tag text (now neutral muted tags like the other services), the curved preloader waveform (only the straight loading line remains), the five capability diagrams/plates, and the visible footer location line (location keywords now live in metadata, JSON-LD and llms files, not the footer).

## Accessibility, SEO, performance

- **Accessibility:** WCAG 2.2 AA contrast floor applied (small meta text raised; premise note switched to ink on orange; manifesto unlit floor ≥ 3:1 for large text), semantic landmarks, one `h1`, keyboard-operable accordion/chapters/footer, visible focus outlines, `aria-expanded`, `aria-current`, `aria-live`, reduced-motion static experience, motion pause control, no-JS fallback content. axe-core: **0 violations** on desktop and mobile (capabilities + open accordion state).
- **SEO / AI visibility:** optimized title (`Tracing Signal® — California Studio for Identity, Systems & AI`) and 152-character description covering California studio, custom software development, analytics, systems and AI leverage; canonical; Open Graph + Twitter card with designed 1200×630 OG image; geo meta (`US-CA`); JSON-LD `ProfessionalService` + `WebSite` with `areaServed` (California, Sacramento, San Francisco, Bay Area, Worldwide), expanded `knowsAbout` keyword coverage, and `hasOfferCatalog` for the five services; `robots.txt` explicitly welcoming AI search/assistant/training crawlers plus sitemap; `sitemap.xml` listing home + `llms.txt` + `llms-full.txt`; `llms.txt` summary and `llms-full.txt` full Markdown content; web manifest; self-hosted fonts. Target terms (studio in California/Sacramento/San Francisco/Bay Area, custom software development, analytics, software development, internal tools, development) live in metadata, structured data and llms files, and naturally in the existing visible service copy. **No hidden keyword text was added** — hidden keyword stuffing is a spam risk and ignored by major engines; no invented facts.
- **404 handling:** branded static `public/404.html` (`noindex, follow`, links back to `/` and email, same type/palette, responsive) with clear 404 status. Vite runs in `appType: 'mpa'` with a small plugin that serves `404.html` for unknown HTML routes in dev and preview; `wrangler.jsonc` in both root and production package sets `assets.not_found_handling: "404-page"` so Cloudflare returns the branded 404 without SPA soft-404s. Verified locally: `/missing-page` → HTTP 404 branded page on desktop and mobile.
- **Performance budget:** production build is **~80 KB gzip JS**, **~8.8 KB gzip CSS**, **~3.0 KB gzip HTML**, **~36 KB woff2 fonts** (2 latin subsets). No animation libraries; canvases capped at DPR 2; offscreen/hidden pause.

## Local verification

Detailed evidence is in `qa-report.json` and `design-review.md`. Summary of the last local run:

- 43/43 automated interaction, responsive, reduced-motion, no-JS and motion-pause checks passed (Chromium headless shell), including mobile Distance scroll closure, Becoming reveal and tap interaction.
- No console errors/warnings in production preview or Vite dev (Strict Mode).
- No horizontal overflow at 360, 390, 768, 1024, 1280, 1440 px.
- axe-core WCAG 2.2 AA / best-practice scan: 0 violations (desktop + mobile).
- Branded `404.html` verified locally on desktop and mobile: HTTP 404, `noindex, follow`, no overflow, links back home/email; title/description/JSON-LD/robots/sitemap/llms files validated.
- Original layout parity was verified across six breakpoints before the studio layer (scrollHeight and element boxes identical within 2 px; fonts self-hosted).

## Before every push to GitHub — clean & optimize checklist

Run this routine before every push to `main` (each push auto-deploys on Cloudflare):

- [ ] Remove local caches/build leftovers that are not needed: `.vite/`, `.wrangler/`, `dist/`, `legacy/` (if present). Never commit `node_modules/`, logs, `.DS_Store`, `.env*` — they are covered by `.gitignore`.
- [ ] Run `npm run build` so Vite writes a fresh, optimized build directly into `production_ready_website/public/`; `emptyOutDir: true` removes stale hashed assets automatically.
- [ ] Confirm `production_ready_website/public/` contains only deploy files: `index.html`, `404.html`, `assets/`, `fonts/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `site.webmanifest`, favicon/apple-touch/OG icons, and `_headers`.
- [ ] Do **not** edit, replace or delete the owner-maintained `public/llms.txt` / `public/llms-full.txt`; let Vite copy them verbatim into the build output.
- [ ] Review `git status --short` and stage only source, docs and the rebuilt `production_ready_website/public/` — leave unrelated local deletions or caches out of the commit.
- [ ] Run `npm run typecheck` and a quick `npm run preview` check; then commit and `git push origin main`.

```bash
# from the repository root (clients/tracingsignal/tracingsignal)
rm -rf .vite .wrangler dist legacy     # clean local leftovers if present
npm run build                          # fresh build -> production_ready_website/public/
git status --short                     # review what will be committed
git add <files>                        # stage source/docs + production_ready_website/public
git commit -m "Describe the change"
git push origin main                   # Cloudflare auto-deploys
```

## Cloudflare auto-deploy (main → tracingsignal.com)

The repository is designed so **pushes to `main` auto-deploy** through the existing Cloudflare Workers Builds GitHub connection for worker `black-scene-819f`:

- Root `wrangler.jsonc` sets `assets.directory: "./production_ready_website/public"` and `not_found_handling: "404-page"`.
- `production_ready_website/public/` is committed. Even if the Cloudflare build command is blank (the original plain-HTML setup), the default deploy command `npx wrangler deploy` finds the built site in the repository and deploys it.
- `vite.config.ts` sets `build.outDir: 'production_ready_website/public'` with `emptyOutDir: true`, so `npm run build` writes the production build directly into the committed deploy folder — no `dist/` duplicate and no copy script. If the Cloudflare dashboard Build command is set to `npm run build`, every push also rebuilds from source before `npx wrangler deploy`. Both modes work.
- Recommended Cloudflare Workers Builds settings: repository `subodhss23/tracingsignal`, production branch `main`, root directory `/`, build command `npm run build` (optional but recommended for source rebuilds), deploy command `npx wrangler deploy`. No Cloudflare credentials exist in the repo.
- Owner-maintained `public/llms.txt` and `public/llms-full.txt` are copied verbatim by Vite from `public/` into the build output; source hashes stay identical across `public/` and `production_ready_website/public/`.
- After source/content edits: run `npm run build` (updates the committed production folder), commit source + synced `production_ready_website/public/`, and push to `main`. Cloudflare then deploys automatically.

Manual deploy alternatives still work after `npx wrangler login`:
- `npm run deploy` from the repo root (builds, syncs, then `npx wrangler deploy`), or
- `cd production_ready_website && npx wrangler deploy`.

Full details: [`production_ready_website/instructions.md`](production_ready_website/instructions.md).

## Credits and licenses

- Fonts: Host Grotesk and Instrument Serif via Google Fonts, SIL Open Font License 1.1 (see `public/fonts/LICENSE.txt`).
- Design, copy and code: original Tracing Signal site by Subodh; refactor and studio layer built in this repository.
- No third-party photography or stock imagery is used; all graphics are code-drawn SVG Canvas/CSS.

## Open items for the owner

- Test locally (`npm run dev`) and approve the studio layer.
- Approve (or request changes to) the added interactive details: chapter rail, capability accordion reveals, method dial, kinetic ticker, copy-email button, footer wordmark, motion pause toggle.
- Decide later whether to add proof pages (case studies, bio, insights) once real content exists; none were invented for this single-page scope.
- Push and deploy require the owner's GitHub and Cloudflare authentication.
