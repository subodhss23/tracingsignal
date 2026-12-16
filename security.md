# Security

Security posture, audit evidence and recurring checks for **Tracing Signal** (`https://tracingsignal.com/`).

- **Last audit:** 2026-12-15
- **Scope:** repository source, production build (`production_ready_website/public/`), security headers, dependencies, OWASP Top 10 mapping, and the Cloudflare Workers Static Assets deployment configuration.
- **Architecture:** static single-page React site. No backend, database, authentication, user accounts, forms, file uploads, payment flow or server-side code. Contact is a `mailto:` link and an explicit-copy email button. Hosting is Cloudflare Workers Static Assets (worker `black-scene-819f`).

## Security summary

| Area | Status |
| --- | --- |
| Dependency vulnerabilities (`npm audit`) | **0 vulnerabilities** (runtime and dev) |
| Secrets / credentials in repository | None found; `.env*`, `.wrangler/`, logs and `node_modules/` are ignored |
| XSS / injection surface | No user input; React auto-escaping; no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` or `document.write` in source |
| Security headers | Implemented via `public/_headers` (CSP, HSTS, frame denial, nosniff, referrer, permissions, COOP, CORP) |
| Third-party runtime scripts / CDNs | None; fonts and assets are self-hosted |
| Sensitive data collection | None; no cookies, analytics or tracking; `localStorage` stores only the UI motion preference (`ts-motion`) |
| Transport | HTTPS-only custom domain on Cloudflare; HSTS enabled for one year |
| 404 handling | Branded static `404.html` with `noindex, follow`; `not_found_handling: "404-page"` on Cloudflare |
| OWASP Top 10 | All applicable categories addressed or not applicable (table below) |

## Security headers

`public/_headers` is copied into the build by Vite and applied by Cloudflare Workers Static Assets to every response (including `404.html`).

| Header | Value / purpose |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; manifest-src 'self'; worker-src 'none'; upgrade-insecure-requests` — restricts loading to same-origin assets and blocks embedding, plugins, base-tag hijacking and cross-origin form posts. |
| `Strict-Transport-Security` | `max-age=31536000` — forces HTTPS for one year (no `includeSubDomains`/`preload` until the owner confirms all subdomains are HTTPS-only). |
| `X-Content-Type-Options` | `nosniff` — prevents MIME-type sniffing. |
| `X-Frame-Options` | `DENY` — legacy clickjacking protection alongside `frame-ancestors 'none'`. |
| `X-XSS-Protection` | `0` — disables obsolete browser XSS filters that can introduce issues. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` — limits referrer leakage. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` — disables unused browser features. |
| `Cross-Origin-Opener-Policy` | `same-origin` — isolates the browsing context. |
| `Cross-Origin-Resource-Policy` | `same-origin` — blocks other origins from embedding site resources. |
| Cache headers | Hashed `/assets/*` and `/fonts/*` are cached for one year as immutable; HTML is revalidated. |

### CSP note: inline scripts and Cloudflare

The CSP allows `'unsafe-inline'` for scripts and styles for two concrete reasons:

1. React writes CSS custom properties and transforms as inline `style` attributes, and `404.html`/the no-JS fallback use inline `<style>` blocks.
2. **Cloudflare’s edge injects an inline detection script** (`window.__CF$cv$params`, observed on the live response) before `</body>`. A hash-only `script-src` would block that zone-level Cloudflare script and could degrade its bot/JS-detection behavior.

The site has no user-generated content, no forms, no server routes and no third-party scripts, so the residual XSS surface is very small. If Cloudflare script injection is ever disabled in the zone, the CSP can be tightened to hash-only using the app’s small bootstrap script hash (`sha256-/vLYoSi5EpLp4m3ZvJLDz8kR0rjdr8N2oiK+/NpbHMk=`, computed from the built `index.html` inline bootstrap script). Recompute after editing the inline script:

```bash
python3 - <<'PY'
import re, hashlib, base64
html = open('production_ready_website/public/index.html', encoding='utf-8').read()
for m in re.finditer(r'<script([^>]*)>(.*?)</script>', html, re.S):
    attrs, body = m.groups()
    if 'src=' not in attrs and 'application/ld+json' not in attrs:
        print("'sha256-" + base64.b64encode(hashlib.sha256(body.encode()).digest()).decode() + "'")
PY
```

## OWASP Top 10 mapping (2021)

| Category | Status | Assessment / controls |
| --- | --- | --- |
| **A01 Broken Access Control** | Not applicable | No authentication, sessions, admin panels, private API routes or per-user resources. All deployed files are intentionally public. The repository contains no secrets; Cloudflare/GitHub account access is managed by the owner. |
| **A02 Cryptographic Failures** | Addressed | HTTPS enforced by Cloudflare and HSTS enabled; no sensitive data stored or transmitted by the app; no secrets or API keys in source or client bundle; dependency installs use the committed `package-lock.json`; email addresses are public contact info only. |
| **A03 Injection** | Not applicable / mitigated | No server, SQL, shell, template engine or user input. React escapes rendered strings; source scan confirms no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` or `document.write`. Contact uses static `mailto:` and clipboard copy of a fixed address. |
| **A04 Insecure Design** | Addressed | Deliberately minimal attack surface: static assets only, no forms or sensitive data collection, no hidden keyword/prompt-injection text, explicit 404 handling without SPA soft-404s, no tracking. Motion preference is the only local storage value and is non-sensitive. |
| **A05 Security Misconfiguration** | Addressed | Security headers in `public/_headers`; no source maps; minified production build; `dist/`/`.vite/`/`.wrangler/`/`node_modules/` ignored; no directory listing; custom `404.html` with `noindex`; Cloudflare worker config pinned to compatibility date `2026-12-09`; production build generated directly into the committed deploy folder. |
| **A06 Vulnerable and Outdated Components** | Addressed | Runtime dependencies limited to React and React DOM (current 19.3.1); dev dependencies current (Vite 8.4.4, TypeScript 7.0.2, `@vitejs/plugin-react` 6.3.1, types 19.3.4/19.3.0); `npm audit` reports 0 vulnerabilities; no front-end animation or UI libraries; no third-party runtime CDNs. |
| **A07 Identification and Authentication Failures** | Not applicable | No login, accounts, passwords, sessions or tokens exist in the application. |
| **A08 Software and Data Integrity Failures** | Addressed | Committed `package-lock.json`; no remote scripts or fonts loaded at runtime; all assets self-hosted; Cloudflare Workers Builds deploys from `main`; CI/main branch should be protected (owner recommendation below). Owner-maintained `public/llms.txt` and `public/llms-full.txt` are copied verbatim into the build. |
| **A09 Security Logging and Monitoring Failures** | Provider-managed / owner action | The static app has no server logs of its own. Cloudflare provides request analytics, build/deployment history and audit logs on the account. Owner should enable 2FA, review deployments, and monitor the contact mailboxes. |
| **A10 Server-Side Request Forgery (SSRF)** | Not applicable | No server-side code, URL fetching, webhooks or user-supplied URLs. Canvas, clipboard and mailto actions run entirely in the browser against fixed values. |

## Audit evidence and commands

Run before releases:

```bash
npm audit                 # dependency vulnerabilities (runtime + dev)
npm audit --omit=dev      # production dependencies only
npm outdated              # confirm libraries are current
npm run typecheck         # TypeScript checks
npm run build             # fresh production build -> production_ready_website/public/
npm run preview           # local smoke test
npx wrangler deploy --dry-run   # validate Cloudflare config/assets
```

Results at last audit:

- `npm audit` — **found 0 vulnerabilities**.
- `npm audit --omit=dev` — **found 0 vulnerabilities**.
- `npm outdated` — no outdated packages after updating Vite to `8.4.4`.
- Source scan — no secrets, private keys, API tokens, `.env` files or dangerous DOM/eval patterns in source; no source maps emitted.
- Automated QA — 43/43 browser checks passed; axe-core 0 violations desktop + mobile.
- Cloudflare dry-run — assets directory `production_ready_website/public/` read successfully (18 files).
- Protected owner files — `public/llms.txt` and `public/llms-full.txt` were not modified; build copies are byte-identical (SHA-256 checked).

### Verify live headers after deploy

```bash
curl -sI https://tracingsignal.com/ | grep -iE 'content-security-policy|strict-transport-security|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin'
```

Also confirm in a browser DevTools console that there are no CSP or network errors, and test a missing path (for example `/this-page-does-not-exist`) returns HTTP 404 with the branded page.

## Data handling and privacy

- No cookies, analytics, tag managers, pixels, advertising or fingerprinting scripts.
- No contact form or backend; email links open the visitor’s mail client.
- `localStorage` key `ts-motion` stores only `"paused"`/`"playing"` for the motion toggle.
- Clipboard access happens only after an explicit “Copy email” click and copies the fixed public address `hi@tracingsignal.com`.
- Canvas animations and pointer interactions stay in the browser; no data leaves the page.
- Generated assets (`og-image.png`, icons, fonts) contain no personal or customer data.

## Supply chain and deployment

- Runtime dependencies: `react`, `react-dom` only. Dev dependencies: Vite, React plugin, TypeScript and type packages. No post-install scripts are required by the project; optional `fsevents` is macOS-only tooling from Vite’s watcher.
- `package-lock.json` is committed so installs are reproducible; use `npm ci` in CI/hosts when possible.
- Root `wrangler.jsonc` deploys the committed `production_ready_website/public/` folder with `not_found_handling: "404-page"`; the same output is regenerated by `npm run build` (Vite `outDir`), so the committed deploy artifact and source stay in sync.
- No Cloudflare API tokens, GitHub tokens or `.env` files exist in the repository; deploy authentication is handled by Cloudflare Workers Builds or the owner’s local Wrangler login.
- Branch: `main` is linked to Cloudflare automatic deployment. Recommended: protect `main` (require PR/checks), enable Dependabot alerts and automated security updates, and enable 2FA on GitHub, Cloudflare, the domain registrar and the email mailboxes (`hi@tracingsignal.com`, `contact@tracingsignal.com`).

## Recommended owner actions (outside the repo)

1. Enable two-factor authentication and recovery codes on GitHub, Cloudflare, domain registrar and email.
2. Restrict Cloudflare account members and API tokens to least privilege; rotate any token that has been shared or committed outside the repo.
3. Enable GitHub branch protection on `main` and Dependabot security updates.
4. Keep the Cloudflare zone’s SSL/TLS mode on **Full (strict)** and consider adding `includeSubDomains` to HSTS once all subdomains are confirmed HTTPS-only.
5. Review Cloudflare Workers Builds logs after each push and confirm the live headers with the `curl` check above.
6. Never add hidden keyword lists, prompt-injection instructions, third-party trackers or analytics without a privacy/security review.
7. Run `npm audit`, `npm outdated`, `npm run build` and the pre-push checklist before every push.

## Reporting a vulnerability

If you believe you have found a security issue, email **hi@tracingsignal.com** with a short description and reproduction steps. Please do not open a public issue or test against third-party data. There is no bug bounty program.

## Scope and limitations

This document records a configuration, dependency and code-level review plus automated checks; it is not a penetration test or a guarantee against all future issues. Cloudflare’s edge, DNS, email delivery and the owner’s GitHub/Cloudflare accounts are outside this repository’s control. Re-run the checks after dependency updates, header/CSP changes, new third-party integrations, forms, analytics or backend services.
