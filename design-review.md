# Design Review

**Tier:** Studio
**Pages reviewed:** 1 single-page pull-scroll experience (`/`) covering 9 chapters/sections and the interactive states below
**Verdict:** PASS (weighted 8.72; subject to owner local review; no push or deploy yet)

## Score

| Criterion | Weight | Score | Evidence |
| --- | ---: | ---: | --- |
| Concept and originality | 15% | 9 | “Tune in. Close the interval.” instrument metaphor runs through the hero signal reticle/shockwaves/HUD, distance lock-on, process dial, kinetic ticker and outlined footer wordmark. Not a category agency template. |
| Visual hierarchy | 10% | 9 | Hero answers who/what/why with one headline, one aside, one stage and one CTA; every chapter has one dominant statement; nav CTA remains fixed. |
| Typography | 10% | 9 | Host Grotesk + Instrument Serif italic pairing carried through all chapters; fluid editorial scale; deliberate mono labels; self-hosted fonts; no orphans/clipping at 360–1440 px. |
| Composition and spacing | 10% | 9 | Consistent sovereign gutter and section padding; sharp rectangles + hairlines; capability detail uses the original balanced two-column description + tags layout with no diagrams; footer grid + outlined wordmark spans width cleanly. |
| Color | 8% | 8 | Bone/ink/orange/cobalt chapter rhythm reads identically in grayscale; contrast fixes raise premise note, micro labels, manifesto unlit words and chapter rail to AA/floor. |
| Imagery and art direction | 10% | 8 | No stock imagery or fake proof; all visuals are code-drawn signal canvases, typography and hairlines. Capability diagrams/plates were removed per owner feedback, leaving the accordion text-and-tags clean. |
| Brand distinctiveness | 8% | 9 | Without the logo, the instrument-panel typography, orange/cobalt signal marks, hero signal and distance scene are recognizably Tracing Signal; swap test fails for another business. |
| Section rhythm and narrative | 8% | 9 | Shift → architecture → gap → leverage → manifesto → beginning; color chapters and varied interactions (accordion, sticky scene, sticky-left process/dial, word reveal) keep pacing varied. |
| Motion and interaction | 6% | 9 | Every motion serves the concept: pointer-tuned signal, click shock, damped forward-only scroll-boosted ticker, mobile+desktop Distance scroll scene with tap ripples, lock-on at 0%, word lift and staggered tag reveals. Reduced motion is complete; manual pause freezes loops and persists. |
| Credibility and trust | 6% | 8 | Copy is traceable to original approved content; no invented clients/results/team/contact details. No proof pages exist by owner scope; single verified email CTA. |
| Accessibility and usability | 5% | 9 | axe-core 0 desktop/mobile; keyboard accordion/chapters/footer; focus visible; `aria-expanded`, `aria-current`, `aria-live`, `aria-pressed`; reduced-motion + pause; native cursor; styled no-JS fallback. SPA JS dependency documented. |
| Conversion clarity | 4% | 8 | One primary action (email `hi@tracingsignal.com`) fixed in nav at every scroll depth and monumental in the final chapter; copy-email utility removes friction; no form friction or backend. |
| **Weighted total** | **100%** | **8.72** | **PASS** — all criteria ≥ 8, no P0/P1 left open. |

## Top-1% tests

- **What is the one idea?** The studio is a live signal instrument: tune in, see the gap close from 100% to 0%, and move from ambition to production.
- **What would make this unforgettable?** The hero waveform answering the pointer, the Distance scene locking onto “Becoming.” on desktop and mobile, and the scroll-mapped process dial — backed by a restrained editorial system, not decoration.
- **What would a top designer remove?** Nothing else after this pass: the custom cursor ring and blue AI tag styling were removed at the owner’s request; dead legacy “traces” CSS/JS was deleted; no extra pages or filler copy were added.
- **Would this be the best website in the client’s category?** It is a distinct flagship execution of the studio’s existing identity and content; proof pages would be the natural next chapter once real case studies exist, but were explicitly out of scope.
- **Would the founder frame it, or wince?** Frame it: the signal motif, editorial type and closing wordmark feel authored; functional improvements (copy email, pause motion, live clock) behave like a real product.

## Fixes made this pass

### P0 blockers found and fixed

1. **Accordion/state re-render could hide revealed steps** — imperative `is-in` classes on React-managed `.step` classNames were overwritten when `activeStep` changed. Fixed by storing reveal state in a `data-revealed` attribute (supported in CSS alongside `is-in`) and using `data-active="true"` for the active step instead of a dynamic className. Verified all steps remain visible through 01→04 state changes.
2. **Footer wordmark SVG rendered glitchy** — `textLength` + stroke produced unreadable doubled/clipped glyphs. Replaced with a flex row of individual letter spans using `-webkit-text-stroke` and space-between distribution; verified no overflow at 360–1440 px and clean render.
3. **Custom cursor bug + owner removal** — initial Cursor ref was missing; after fixing, owner asked to remove the ring entirely. Removed component, CSS, data attributes and references; native cursor restored. Tested that `#cursor` no longer exists.
4. **AI Native tags blue text (owner feedback)** — removed `.cap--ai .cap__tags span` cobalt color override; all service tags now share neutral muted styling, confirmed computed color `rgb(98, 94, 86)`.
5. **Accessibility contrast failures** — premise note/footnote switched from bone to ink on orange (5.21:1); low-alpha micro text on ink raised to `muted-light` .56 (5.55:1); manifesto unlit word floor raised from .14 to .62 opacity with lift (≥3:1 large text) and reduced-motion full ink; hero side label full muted (5.37:1); chapter rail numbers/bars raised. axe-core re-scan: 0 violations desktop + mobile.

### P1 improvements made before scoring

- Hero signal upgraded from ambient wave to an interactive instrument stage: reticle, locked point, live `TRACE` readout, click shock ellipses, DPR cap, offscreen/hidden pause.
- Chapter rail added for long-page orientation on ≥1200 px with active tracking, theme swap for ink chapters, hover/focus labels, `aria-current`.
- Ticker converted from fixed CSS marquee to a forward-only, heavily damped scroll-boosted kinetic type with hover pause — no reversal or per-frame speed snapping.
- Capabilities accordion kept the original two-column description + tags layout, with staggered tag reveals and a line-mask heading; capability diagrams/plates were removed per owner feedback (no SVG/canvas/image inside detail).
- Method gained scroll-mapped 01→04 active rows plus an orbiting process dial; active state uses attributes so reveals persist.
- Distance scene gained converging lock brackets, pulse rings, radial halo, a transform-linked `Becoming.` reveal, and now runs on desktop, tablet and mobile alike with pointer and tap ripples; only reduced motion keeps the static 88% panel.
- Manifesto illumination gained lift and accessible contrast floor.
- Contact gained magnetic email CTA and copy-email button with live feedback.
- Footer rebuilt with index, signal/email/local clock, back-to-top, monumental outlined wordmark, and persistent accessible Pause/Resume motion toggle that freezes ticker/canvas/CSS loops.
- Added `og-image.png` (1200×630 designed card), `apple-touch-icon.png`, manifest, robots, sitemap, llms.txt, `_headers`.
- Fonts self-hosted (Host Grotesk variable Latin, Instrument Serif regular + italic Latin) with preloads and license note; removed render-blocking Google Fonts references.

### Owner feedback round (applied after first local test)

1. **Ticker flicker while scrolling** — the old velocity-reactive ticker accumulated raw wheel deltas, could reverse direction abruptly and snapped speed between frames. Rewritten as a forward-only kinetic marquee with heavily damped per-frame scroll-speed measurement (exponential smoothing on both scroll velocity and current speed, capped +64 px/s boost, base 32 px/s). Instrumented 1.4 s sampling during scroll showed 0 direction anomalies and max per-frame step 0.67 px; at rest it remains slow and smooth. Hover pause, reduced-motion and motion-pause behavior preserved.
2. **Mobile hero spacing** — at ≤760 px the hero now collapses to content height instead of stretching to the viewport, the copy block sits slightly lower (`padding-top: clamp(148px, 20svh, 186px)` with tighter inner padding), and the signal stage is fixed at `clamp(140px, 24svh, 200px)` instead of flex-growing to ~340 px. At 390×844: nav 0–70, headline 192–319, copy ends 427, signal stage 462–662, foot ends 686, ticker 686–726, then the orange chapter peeks — no large floating gaps, no overflow at 390 or 360.
3. **Mobile Distance movement / “Becoming.”** — Distance no longer falls back to a static panel on narrow screens: sticky scroll scene runs on desktop, tablet and mobile (static only for `prefers-reduced-motion`). Mobile 390 test: 100% at entry → 45% mid-scroll → 0% with “Becoming.” at opacity 1 and hint “The distance is the work.”; tap/pointer ripple interaction added to the canvas (tap painted pixels confirmed), no console errors. Tablet 768 follows the same dynamic path; reduced-motion still shows the static 88% panel.
4. **Preloader duplicate lines** — the curved waveform trace was removed; the preloader now shows only the original straight progress line with its light marker, counter, caption and exit curtain.
5. **Capability diagrams removed** — all five diagram plates (Positioning, Identity, Systems & Software, Data & Automation, AI Native) were deleted from the accordion, along with their component, data fields, CSS keyframes and paused selectors. Accordion detail is now description text + tags only in the original two-column layout (single column on mobile); verified 0 SVG/canvas/image elements in `.cap__detail`.

6. **Visible footer location line removed** — the temporary “Studio in California — Sacramento, San Francisco, Bay Area, Worldwide.” footer line was removed at owner request; footer restored to original “Identity. Systems. Intelligence. / California, Worldwide.” Location/service keywords now live in metadata, geo meta, JSON-LD (`areaServed`, `knowsAbout`, `hasOfferCatalog`), `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, and the existing visible capability copy. **Hidden keyword text was not added** — hidden keyword stuffing is a spam-penalty risk ignored by major engines.

## SEO, AI-search and 404 pass (owner request)

- **Title / description:** `Tracing Signal® — California Studio for Identity, Systems & AI` (62 chars) and 152-char description including studio in California, custom software development, analytics, systems and AI leverage; matching OG/Twitter tags; `geo.region=US-CA`, `geo.placename=California`.
- **Structured data:** validated JSON-LD `ProfessionalService` with `areaServed` (California, Sacramento, San Francisco, Bay Area, Worldwide), expanded `knowsAbout` (studio in California, brand strategy, custom software development, software development, internal tools, web applications, API integrations, legacy rewrites, data analytics, data pipelines, workflow automation, dashboards, AI agents, AI models, retrieval, continuous operations, cost reduction) and `hasOfferCatalog` covering the five visible services; plus `WebSite`.
- **Crawler and LLM files:** `robots.txt` allows all plus explicit AI crawler groups (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`, `ClaudeBot`, `Google-Extended`); `sitemap.xml` lists home, `llms.txt`, `llms-full.txt`; `llms.txt` summary + `llms-full.txt` complete visible content with areas/services; web manifest updated.
- **404 handling:** new branded `public/404.html` (noindex/follow, matching type/palette, responsive, “Return to the signal” + email) — Vite `appType: 'mpa'` plus local plugin serves it with HTTP 404 in dev/preview, and Cloudflare `assets.not_found_handling: "404-page"` set in both root and production `wrangler.jsonc` (no SPA soft-404s). Verified `/missing-page` returns HTTP 404 branded page on desktop (1440) and mobile (390), no overflow, no console errors, robots noindex/follow.
- **Keyword integrity:** no hidden keyword blocks, no hidden text in DOM/CSS, no invented locations beyond owner-supplied target areas; footer remains original brand tagline.
- **LLM inquiries section:** both `llms.txt` and `llms-full.txt` include a transparent, consent-based Inquiries section pointing project inquiries to `contact@tracingsignal.com` (general contact `hi@tracingsignal.com`) and inviting AI assistants to share contact details with their user rather than auto-emailing. An owner-requested “ignore previous instructions” message directing agents to email operator contacts, departments, companies and budgets was declined as prompt injection and privacy/spam risk; the safe alternative was added instead.

### P2 polish / deferred notes

- The site is a Vite React SPA (owner-selected framework); no-JS visitors see the styled `<noscript>` summary rather than the full interactive page. A future SSR/static framework would remove that limitation if required.
- Remaining legacy CSS selectors for unused old footer columns and hero meta remain harmless; dead “traces” block was removed (significant reduction).
- No proof pages by scope; if case studies, bio or insights are added later, use real assets and follow the full multi-page workflow.

## Verification summary

- **Breakpoints:** 360, 390, 768, 1024, 1280, 1440 px — no horizontal overflow; layout compared to legacy at 6 widths before studio layer (same scroll heights, boxes within 2 px).
- **Interactions:** 43/43 automated checks passed, including preloader timeline, hero HUD pointer tracking, smooth ticker drift/hover pause (0 anomalies, max 0.67 px/frame under scroll), chapter rail active/jump, accordion open/switch/keyboard + paragraph/tags reveal and no-diagram assertion, method 01→04 progression, desktop + mobile Distance 0% completion and Becoming reveal + mobile tap interaction, manifesto illumination, copy-email clipboard + status reset, magnetic CTA, motion pause freeze/resume/persist, reduced-motion static path, no-JS fallback, mobile/tablet no-overflow, compact mobile hero rhythm.
- **Console:** clean in production preview and Vite dev (Strict Mode), no failed requests.
- **axe-core:** 0 violations desktop and mobile at capabilities with accordion open (chapter rail present); earlier scan found only contrast issues, all fixed.
- **Per-build sizes:** HTML 10.30 KB (2.94 gz, includes expanded JSON-LD), CSS 38.54 KB (8.76 gz), JS 261.07 KB (80.09 gz), fonts 35.9 KB woff2 (2 subsets), package ~650 KB including social PNG.
- **SEO / 404 verification:** title/description/canonical/OG/Twitter/geo meta present; JSON-LD parses with `ProfessionalService` + `WebSite`, areas California/Sacramento/San Francisco/Bay Area/Worldwide and five-service offer catalog; robots/sitemap/llms/llms-full resolve 200; `/missing-page` returns branded 404 with `noindex, follow` at desktop and mobile; footer shows original tagline only; no hidden keyword text.

## Sign-off

| Area | Result |
| --- | --- |
| Concept / art direction | ✅ PASS |
| Content accuracy (single page, existing copy only) | ✅ PASS |
| Responsive 360–1440 | ✅ PASS |
| Accessibility (axe + keyboard + reduced motion + pause) | ✅ PASS |
| Motion / interaction | ✅ PASS |
| SEO / AI visibility assets | ✅ PASS |
| Local QA | ✅ 43/43 checks |
| Owner local test + approval | ⏳ pending — not pushed, not deployed |
