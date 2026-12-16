# Brief

## Company

- **Name:** Tracing Signal (wordmark `TRACING SIGNAL®`)
- **Category:** Studio / digital consultancy — identity, custom software, systems, data & automation, AI leverage
- **Location / service area:** California, working worldwide
- **Owner:** Subodh (`subodhss23` on GitHub) — confirmed by owner request and footer credit “Built in California by Subodh”
- **Tagline:** Identity. Systems. Intelligence.
- **Contact:** hi@tracingsignal.com (only published contact channel)
- **Current site:** https://tracingsignal.com/ — live site matches the GitHub repository `subodhss23/tracingsignal`, which contained one `public/index.html` (92 KB) with inline CSS and JavaScript.

## Engagement

- **Tier:** Studio — owner asked for studio.md-level features and Awwwards-nominee-level craft, motion and design delight.
- **Task:** Refactor the site from one `index.html` into a modern framework + JavaScript project, keep it as a **single-page pull-scroll** experience, and make it production-ready for Cloudflare hosting at https://tracingsignal.com/.
- **Framework:** Vite + React + TypeScript SPA (owner selected).
- **Scope:** Single page only. Systems, Gap, Leverage narrative with the existing sections. **No** Work/case studies, team bio, testimonials, articles, pricing, or extra routes. Only use what already exists.
- **Missing proof:** No case studies, testimonials, credentials, pricing, phone, address or team bios exist. Do not invent them; they are explicitly out of scope for this single-page build.
- **Hosting:** Cloudflare Workers Static Assets, `$0`; keep existing worker name `black-scene-819f` and the existing `tracingsignal.com` domain binding.
- **Repository:** local clone at `clients/tracingsignal` (its own git repo), branch `refactor/vite-react`.
- **Delivery rule:** Do **not** push code and do **not** deploy. Owner will run locally, test, and give approval first.

## Design decisions and requested changes

- Preserve the existing identity: bone/ink/orange/cobalt palette, Host Grotesk + Instrument Serif, grain, signal-motif canvases, editorial scale, one-page chapter rhythm.
- Add studio-level craft: live hero signal reticle/shockwaves/HUD, preloader counting curtain with straight progress line, chapter rail, scroll-reactive ticker, scroll-mapped method dial, stronger Distance lock-on, magnetic CTAs, copy-email feedback, monumental footer wordmark, accessible pause-motion control.
- **Remove** the custom cursor ring around the mouse (owner request); restore the native cursor.
- **Remove** the blue/cobalt text color on the AI Native capability tags (owner request); use the same neutral muted tags as every other service.
- Keep all pages single-page: nav links and footer links are in-page anchors only.
- Owner feedback round applied: (1) smooth the middle ticker while scrolling (no flicker/jerk or direction reversal — damped forward scroll boost), (2) compact mobile hero spacing and move the text slightly lower for uniform rhythm, (3) give mobile Distance view real scroll movement, “Becoming.” reveal and touch/tap interaction instead of a static panel, (4) remove the curved waveform line in the preloader and keep only the straight loading line, (5) remove the capability diagrams/plates from Positioning, Identity, Systems & Software, Data & Automation and AI Native, leaving the clean description + tags layout, (6) remove the visible footer location line and keep location/service keywords in metadata/schema/llms files — hidden keyword text in the page was declined as a search-spam risk per `seo.md`.
- WCAG 2.2 AA is the floor; respect `prefers-reduced-motion` and provide a pause-motion control.
- No invented facts, no stock photography, no third-party runtime scripts.

## Assumptions

- “Full-fledged studio website” means a flagship-quality execution of the existing single-page site, not a multi-page sitemap, because the owner explicitly excluded case studies, team bios, testimonials and articles and asked for “single page pull scroll.”
- Footer owner credit remains “Built in California by Subodh” — no fuller legal name or address was supplied, so none was added to visible copy.
- Cloudflare worker name and compatibility date are kept as-is from the existing repository (`black-scene-819f`, `2026-12-09`).

## SEO keywords supplied by owner (2026-12-15)

- studio in california, studio in sacramento, studio in san francisco, Bay Area
- custom software development, analytics, software development, internal tools, development
- Implementation: title/description/OG/Twitter, geo meta, JSON-LD `areaServed` + `knowsAbout` + `hasOfferCatalog`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, and naturally in existing visible capability copy. No hidden keyword text.

## Open questions for the owner

- Approve the studio-layer interactions and copy-less UI labels (Chapter rail labels reuse existing section names; contact copy button and motion toggle introduce small functional labels).
- If proof pages are wanted later, supply real case studies, bio, photos, logos and testimonials; do not fabricate.
- Push and deploy credentials: owner to authenticate `gh` and `wrangler` after local approval.
