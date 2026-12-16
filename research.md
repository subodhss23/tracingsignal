# Research

## Scope

This is the owner’s own site refactor, not a new-client prospecting engagement. Research is an audit of the existing repository, live site, current stack and visitor flow, plus the design/engineering standards in `website_builder_prompts` (`studio.md`, `design-excellence.md`, `user_experience.md`, `anti_ai.md`, `seo.md`, `motion-and-3d.md`, `production.md`, `qa-checklist.md`).

## Sources

- Live site: https://tracingsignal.com/ (fetched 2026-12-15; HTTP 200 via Cloudflare; content identical to repo’s `public/index.html` except a Cloudflare-injected beacon script).
- Repository: https://github.com/subodhss23/tracingsignal (`main`, commits `52e1e66 updating view port to vertical monitor view`, `e83ed4f configure cloudflare automatic deployment`, `ddaa206 first version of tracing signal`).
- Original pre-refactor source: `legacy/index.html` (92,489 bytes, 2,574 lines), now removed from the working tree and available in Git history at commit `52e1e66`.

## Current site audit

| Area | Finding |
| --- | --- |
| Structure | Single HTML file: one `<style>` block (~40.7 KB, 1,251 lines), one `<script>` block (~31.1 KB), inline SVG favicon data URI, Google Fonts stylesheet. |
| Sections | Preloader; nav; hero + live signal canvas; ticker; premise; capabilities accordion (5 services); sticky Distance canvas scene; method (4-week steps); manifesto word illumination; contact; footer. |
| Strengths | Strong, ownable art direction (bone/ink/orange/cobalt, Host Grotesk + Instrument Serif italic, editorial scale); live canvas signal; scroll-driven Distance story; clear one-page narrative; fast static payload; existing reduced-motion handling and mobile layouts. |
| Maintainability | All markup, copy, styles and behavior in one file; dead CSS/JS for a removed “traces” section (~175 lines CSS + JS); repeated copy arrays only in markup. |
| Metadata / SEO | Title + description + basic OG tags, but no canonical, no OG/Twitter image, no JSON-LD, no `robots.txt`, no `sitemap.xml`, no `llms.txt`, no manifest/apple touch icon. |
| Fonts | Render-blocking third-party Google Fonts request with three Host Grotesk weight declarations pointing to the same variable font. |
| Motion/perf | Canvas loops run rAF visibly; DPR capped at 2; offscreen/tab-hidden handling exists. Custom cursor ring ran a continuous rAF loop and hid nothing of the native cursor; owner later removed it. Ticker used a fixed CSS marquee. |
| Accessibility | Semantic landmarks and skip link exist; accordion uses `aria-expanded`; canvas `aria-hidden`. Contrast audit found issues: premise note bone-on-orange (3.1:1 at 14 px), several low-alpha micro labels (2.6–4.4:1), manifesto unlit words at 0.14 opacity, hero side label at 0.7 opacity. No pause control for continuous motion (WCAG 2.2.2). |
| Content | Accurate, distinctive studio copy; no proof pages, case studies, team, testimonials, pricing or articles. Owner explicitly excluded adding those. |
| Hosting | Cloudflare Workers Static Assets: `wrangler.jsonc` name `black-scene-819f`, compatibility date `2026-12-09`, assets directory `./public`. Live domain already on Cloudflare. |

## Visitor flow (preserved)

1. **Arrive** — preloader tunes in; hero states who/what/why (“It is time to reimagine your identity”, studio in California, identity/systems/AI leverage) and offers “Start a trace”.
2. **Understand the shift** — orange premise chapter makes the gap between self and perception the problem.
3. **See the architecture** — five capabilities as an accordion; each reveals its description and tags (capability diagrams/plates were removed per owner feedback). They are the only service detail because no service pages are requested.
4. **Feel the gap** — dark sticky scroll scene closes the interval from 100% to 0% and resolves into “Becoming.”.
5. **See the leverage** — four-week process rows stay in view while a dial and highlight advance 01→04; AI leverage stat stays alongside.
6. **Take the note** — manifesto illuminates word by word; “Engineer what comes next.”
7. **Act** — contact chapter gives one large email link (plus copy-email utility and local time); footer closes with index, signal, wordmark and motion control.

Entry → understand → trust → act is complete on one page. Contact is `mailto:hi@tracingsignal.com`; there is no form, backend or sensitive data collection.

## Competitive / category context

Studio peers typically lead with work grids, reel videos, team photos and case-study pages. Tracing Signal deliberately has none of those in this scope, so it must win on a strong point of view, craft, motion and clarity rather than portfolio volume. The site’s “signal / interval / tuning” instrument motif turns that constraint into a coherent art direction instead of generic agency template sections. No external competitor claims are needed in the deliverable.

## Constraints carried into strategy

- Single page, pull-scroll, existing content only.
- Vite + React + TypeScript SPA (owner choice).
- Keep Cloudflare worker `black-scene-819f` and domain binding; `$0` static hosting.
- No push or deploy without owner local test and written approval.
- Studio-tier craft expected; accessibility and reduced motion remain non-negotiable.
