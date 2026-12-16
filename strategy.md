# Strategy

## Positioning

Tracing Signal is a California studio that builds identity, custom software, systems, and AI leverage — “half the time, twice the quality.” The site argues one idea: **the distance between what a business is and how the world experiences it is closed by engineering the next version of it.** Identity, systems, data and AI are the instruments used to close that interval.

- **Primary audience:** founders and decision makers who want technology as a competitive advantage and value judgment plus velocity.
- **Single action:** start a conversation by email (`hi@tracingsignal.com`), reachable from the fixed nav CTA at every scroll depth and from the final contact chapter.
- **Category convention rejected:** agency portfolio grid / case-study carousel / stock team photography. The site is an instrument panel with one continuous trace, not a deck.
- **Constraint turned into direction:** no extra pages, proof or invented content. Everything wins through concept, typography, composition, motion and engineering craft on the existing single page.

## Concept: “Tune in. Close the interval.”

The site behaves like a live signal instrument:

- **Arrival** — a dark preloader counts to 100 along one straight orange progress line with a light marker; the curtain lifts to bone-white editorial type and a blue signal canvas.
- **Hero** — the headline carries the idea; the waveform stage responds to the pointer with a reticle, locked point, live `TRACE` readout and click shock ellipses.
- **Rhythm** — color chapters mark the narrative: bone (hero, capabilities, method) → orange (premise, manifesto) → ink (distance, contact, footer), with a light ticker between hero and premise.
- **Signature moments** — the Distance sticky scene closes from 100% to 0% on desktop and mobile, draws lock-on brackets and pulse rings, and resolves into a serif “Becoming.”; the capability accordion opens cleanly to its description and tags with staggered reveals; the manifesto illuminates word by word; the footer ends in a monumental outlined wordmark.
- **Mood:** precise, warm, editorial, confident, quietly kinetic. Not glassy, not neon, not gamified.
- **Refuses:** generic card grids, gradient text, badge rows, stock imagery, invented metrics/case studies, extra pages, custom cursor gimmick, blue-tinted AI tags.

## Design system

### Color

| Token | Value | Role |
| --- | --- | --- |
| Bone | `#EDEAE2` | Primary paper ground |
| Bone 2 | `#E2DED3` | Secondary paper (reserved) |
| Ink | `#0D0D0B` | Type, dark chapters, footer |
| Ink 2 | `#151512` | Reserved surface |
| Muted | `#625E56` | Secondary text on bone (5.37:1) |
| Muted light | `rgba(237,234,226,.56)` | Secondary text on ink (5.55:1) |
| Line | `rgba(13,13,11,.17)` | Hairlines on bone |
| Line light | `rgba(237,234,226,.16)` | Hairlines on ink |
| Orange | `#FF4A1F` | Signal accent, dots, highlights, CTA |
| Orange field | `#F0471F` | Full-bleed orange chapters, scrolled nav |
| Cobalt | `#2A36F5` | Editorial italic headline accent, AI/periodic accents |
| Canvas blue | `#7580FF` | Distance canvas line color on ink (contrast-safe on dark) |

Accessibility corrections from the legacy site: premise note and footnote are ink on orange; manifesto unlit words stay at ≥0.62 opacity (≥3:1 large-text floor) and lift into full ink; all low-alpha micro text on ink uses the 0.56 token or stronger; hero side label uses solid muted; chapter rail inactive marks are legible. Functional UI keeps AA contrast for normal text and 3:1 for non-text indicators.

### Typography

- **Sans:** Host Grotesk (variable 300–600, self-hosted woff2 Latin subset) — display headlines, body, buttons.
- **Serif italic:** Instrument Serif 400 italic (self-hosted Latin subset) — emphasis inside headlines and “Becoming.”; normal roman file included for completeness.
- **Mono:** system stack (`SF Mono`, `SFMono-Regular`, ui-monospace, `Cascadia Mono`, Menlo) — labels, metadata, instrument readouts.
- **Scale:** hero `clamp(52px, min(10.6vw, 18.4vh), 172px)` / .84 leading / -.055em; section statements `clamp(34px, 5.15vw, 80px)`; caps heading `clamp(30px, 4vw, 58px)`; method `clamp(38px, 5vw, 76px)`; manifesto `clamp(32px, 5.4vw, 86px)`; contact email `clamp(30px, 9.3vw, 120px)`; footer outline `clamp(26px, 10.4vw, 164px)`.
- **Rules:** no accent underlines except the intentional email underline; `.mono` labels 8–11px; no text below AA.
- **Mobile hero:** at ≤760 px the hero collapses to its content height, the copy block sits lower (`padding-top: clamp(148px, 20svh, 186px)`), and the signal stage has a fixed `clamp(140px, 24svh, 200px)` height with tight margins so the text, stage, footer line, ticker and next orange chapter form an even vertical rhythm.

### Spacing, grid, surfaces

- Page gutter `--pad: clamp(20px, 4.6vw, 72px)` (18px ≤520, 14px ≤380).
- Section padding `clamp(86px, 13vh, 168px)` vertical; section heads use a 1px rule + labels with orange dot.
- Sharp editorial rectangles everywhere; pill radius 999px reserved for the nav CTA, tags and copy button.
- Hairline rules, generous sharp surfaces; global SVG grain overlay at 5.5% soft-light.

### Motion personality

Precise, observant, smooth: `--ease: cubic-bezier(.16,1,.3,1)` and `--ease-io: cubic-bezier(.76,0,.24,1)`. Durations: micro 250–400ms, reveals 550–1000ms, preloader 1.28s + 1.1s curtain. One primary system per concern: CSS for layout, reveals and transitions, rAF for canvases/kinetic ticker/scroll progress. No GSAP/Motion/Three.js needed; the React bundle plus hand-written Canvas/CSS stays under budget.

### Motion / 3D stack

- **Stack:** React state for accordion/method/toggles; rAF + Canvas 2D for hero signal and Distance scene; IntersectionObserver + `data-revealed` for reveals; CSS keyframes for method spin, status blink, subtle transitions.
- **Hero signal:** DPR ≤2, pointer reticle + lock point + shock ellipses + live HUD, pauses offscreen/hidden/paused, static single frame for reduced motion.
- **Distance:** sticky 2.15-viewport scroll scene on desktop, tablet and mobile; only reduced motion falls back to the static 88% panel; lock brackets/pulses near completion; pointer/tap ripples in the line.
- **Ticker:** rAF-driven drift (32 px/s base) with a heavily damped, forward-only scroll boost (max +64 px/s, never reverses or snaps between frames); hover pause; stops for reduced motion/motion pause.
- **Reduced motion:** all non-essential animation removed; content fully visible; preloader completes instantly; ticker static; distance static; words fully lit. On regular mobile/tablet, the Distance scroll scene and tap ripples stay active.
- **Manual pause:** footer toggle persists `ts-motion`, sets `html.motion-paused`, stops canvases/ticker/CSS animations, exposes `aria-pressed`.

### Motion and interaction inventory (studio layer)

| Where | Feature | Why it earns its place |
| --- | --- | --- |
| Preloader | Counting curtain with straight progress line and orange marker (no curved trace) | States the signal idea before content with restraint |
| Nav | Magnetic “Start a trace” CTA | Rewards intent without hiding the target |
| Hero | Pointer reticle, lock point, `TRACE` HUD, click shock ellipses | Makes the abstract “signal” tangible and invites play |
| Chapters | Fixed rail (≥1200px), active state, theme swap, labels | Orientation in a long single page; keyboard anchor nav |
| Ticker | Damped forward scroll-boosted marquee, hover pause | Scroll-reactive detail without flicker or abrupt reversal |
| Capabilities | Clean two-column description + tags detail, staggered tag reveal, line-mask heading (no diagrams/plates) | Keeps service detail readable and lets the copy carry the meaning |
| Method | Scroll-mapped active step + orbiting process dial | Makes the four-week sequence readable at a glance |
| Distance | Lock brackets, pulse rings, halo, transform-linked “Becoming.”, tap/pointer ripples on all viewports | Delivers the concept’s emotional payoff on mobile too |
| Manifesto | Word-by-word illumination + lift | Pace control for the closing argument |
| Contact | Magnetic email CTA, copy-email with live feedback | Removes friction after the argument lands |
| Footer | Full index, live local time, original tagline, outline wordmark, motion toggle | Closes with brand weight and accessible control |

### Accessibility plan

- WCAG 2.2 AA floor: contrast fixes above; semantic landmarks (`header`, three labelled `nav`s, `main`, `footer`), one `h1`, logical `h2`/`h3`; skip link; focus-visible 2px outline; accordion `aria-expanded`/`aria-controls`; chapters `aria-current="location"`; live regions for clipboard status; labelled toggle with `aria-pressed`.
- Keyboard: native buttons/links; Escape not needed (no modal); accordion toggles with Enter/Space; chapter and footer links native anchors.
- Motion: `prefers-reduced-motion` complete static site + manual pause button for WCAG 2.2.2.
- Canvas content is always decorative (`aria-hidden`) with equivalent text in DOM; all headings/CTAs are real HTML.
- No-JS fallback in `index.html` `<noscript>`: styled single-page summary, five service lines, email CTA and contact copy.

### UX flow (single page)

Entry → hero promise → “Start a trace” always fixed → 01 premise → 02 capabilities (accordion + text/tags) → 03 gap scroll payoff → 04 leverage/process → manifesto → 05 contact (mailto + copy) → footer index/wordmark. Nav links jump to Systems, Gap, Leverage; chapters rail mirrors 01–05; footer adds contact/back-to-top. No dead ends.

## Information architecture / page plan

Per owner instruction, **single page only**:

| Route | Purpose | Sections |
| --- | --- | --- |
| `/` | Complete studio narrative and primary conversion | Hero (`#index`), ticker, `#premise`, `#capabilities`, `#distance`, `#method`, `#manifesto`, `#contact`, footer |

No `/work`, `/about`, `/services`, `/insights`, `/pricing`, or `/contact` routes. Anchors are hash links (`#capabilities`, `#distance`, `#method`, `#contact`, `#index`, `#premise`). Unknown paths are ordinary 404s under Cloudflare static assets (no SPA soft-404 setting).

## Copy plan

All visible marketing copy is the existing verified copy (`content.md`). Only small functional UI labels are added: chapter names (existing section labels), `Trace 0.###` HUD, `Copy email`/`Email copied`/`Copy failed` + screen-reader status, `Pause motion`/`Resume motion`, `Week 0n / 04` dial readout. No new claims, statistics, testimonials, client names, bios or pricing.

## SEO and AI visibility plan

- **Target terms (owner-supplied):** studio in California, studio in Sacramento, studio in San Francisco, Bay Area, custom software development, analytics, software development, internal tools, development.
- **Keyword placement:** optimized title (62 chars) and description (152 chars), OG/Twitter, geo meta, JSON-LD `ProfessionalService` with `areaServed` (California, Sacramento, San Francisco, Bay Area, Worldwide), expanded `knowsAbout` and five-service `hasOfferCatalog`; `robots.txt` with explicit AI crawler allows; `sitemap.xml` including llms files; `llms.txt` + `llms-full.txt`; existing visible capability copy (internal tools, custom software, analytics, AI, etc.). No hidden keyword text and no visible geo footer line (owner removed it); hidden keyword stuffing is deliberately refused as a spam/penalty risk.
- **404 handling:** branded static `404.html` with `noindex, follow`, home + email actions, responsive; `appType: 'mpa'` + local Vite middleware; `not_found_handling: "404-page"` in root and package wrangler configs so Cloudflare serves it with a real 404 status.

- Primary intent: brand + service query for “Tracing Signal” studio (identity, systems, software, data automation, AI leverage). One page, one intent.
- Title/meta retained from original; add canonical `https://tracingsignal.com/`, robots, Open Graph site name/locale/image (new 1200×630 designed OG PNG), Twitter summary-large-image.
- JSON-LD `@graph`: `ProfessionalService` (`name`, `url`, `email`, `description`, `slogan`, `areaServed` [California, Worldwide], `knowsAbout` = the five capabilities) + `WebSite`; matches visible content; no invented address/phone/hours/ratings.
- `robots.txt`: allow all + sitemap; open AI crawler policy (default `*` allow) deliberate for a studio site.
- `sitemap.xml`: `/` + `/llms.txt` (per `seo.md`), lastmod 2026-12-15.
- `llms.txt`: H1, blockquote summary, services, process, company facts, contact.
- `site.webmanifest`, favicon SVG, apple-touch-icon PNG.
- No hidden keyword blocks, no extra SEO copy; visible body copy unchanged except UI microcopy.
- SPA limitation documented: Vite React requires JavaScript for the full interactive page; static `<noscript>` fallback gives crawlers/agents without JS the offer summary and email. (Per owner’s framework choice; Astro/SSR was not selected.)

## Performance plan

- Initial production payload: ~2.2 KB gzip HTML, ~9.5 KB gzip CSS, ~81.8 KB gzip JS (React 19 + app; ~268 KB raw), ~36 KB woff2 fonts (2 Latin subsets), plus small PNGs (og 214 KB social-only). No animation libraries, no analytics, no third-party requests, no render-blocking Google Fonts.
- Fonts self-hosted with `font-display: swap`; preload Host Grotesk + Instrument Serif italic.
- Canvas DPR capped at 2; offscreen/tab-hidden/motion-paused stop loops; ResizeObserver avoids layout thrash; rAF-throttled scroll updates.
- Ticker rAF pauses on hover; method spin is a tiny SVG; canvases pause offscreen/hidden/paused.
- Images: only generated brand assets (favicon SVG, apple-touch-icon PNG 2 KB, OG PNG 214 KB not loaded by page). No photos.

## Production and hosting plan

- Build: `npm run build` → Vite writes directly into `production_ready_website/public/` (`build.outDir`, `emptyOutDir: true`); no intermediate `dist/` or copy script.
- `production_ready_website/wrangler.jsonc`: name `black-scene-819f`, compatibility date `2026-12-09`, assets directory `./public`; existing custom domain `tracingsignal.com` remains attached in Cloudflare.
- Root `wrangler.jsonc`: same worker name/date, assets directory `./dist` for direct deploy from source builds.
- `public/_headers`: security headers + immutable caching for hashed `/assets/*` and `/fonts/*`.
- No secrets, env files, or local paths committed; `.wrangler/`, `.vite/`, `node_modules/` ignored and committed deploy output lives in `production_ready_website/public/`.
- **Approval gate:** do not push to GitHub or deploy to Cloudflare until owner runs locally and gives written approval.

## Reference direction

Owned identity as source of truth. References for craft only: oscilloscope/instrument UI, Swiss editorial grids, kinetic type, and restrained studio sites where one motif carries every section. Rejected: generic agency portfolio templates, gradient/glass AI aesthetics, decorative pills/emoji cards, stock team photos, extra pages invented to look “full.”

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Studio layer adds visual noise or competes with content | All features tied to existing motifs; restrained motion; no extra pages or marketing copy |
| Scroll-driven steps lose visibility after state re-renders | Reveal state stored as `data-revealed` attribute + method active state via `data-active`, never collide with React `className` |
| Continuous motion harms accessibility | Reduced-motion static path + persistent footer Pause motion toggle + axe-clean contrast + keyboard controls |
| SPA lacks JS-less content | Rich styled `<noscript>` fallback; documented limitation of owner-selected stack |
| Cloudflare deploy breaks domain | Keep worker name `black-scene-819f` and existing dynamic config; instructions cover verification and rollback; do not change domain routing |
| Owner local test surprises | Cloudflare-linked main with committed production package; README quick start, pre-refactor original available in Git history, QA evidence provided |
