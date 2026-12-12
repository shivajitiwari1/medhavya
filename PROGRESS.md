# Website improvement progress

## 3 December 2026

- Read WEBSITE_IMPROVEMENT.md in full. Created the local `codex/enterprise-website` branch. Existing working-tree edits were preserved.
- Inventoried the 37 indexed marketing URLs and four API routes. Reviewed the current lead, SMTP, indexing and assistant paths. Baseline lint and TypeScript passed.
- Captured baseline Playwright screenshots of home, contact and demo at 360px and 1440px. All six renders returned 200 with a single H1 and no viewport overflow.
- The baseline production build failed because the build could not reach Google Fonts for Inter and Space Grotesk.
- Replaced the build-time font download with the repository's existing Geist package, removed the page-blocking splash and scroll interception, and made the homepage lead with consultation and service discovery.
- Consolidated enquiry validation and delivery, added mock mail and SQLite-backed idempotency, and added private lead search, status, notes, export and history.
- Added bounded body reads, bounded rate-limiter state, trusted proxy configuration and a liveness endpoint. The assistant now defaults to curated responses and adds optional extractive retrieval through mock or local model selection.
- Consolidated sitemap and IndexNow coverage, corrected social previews, added the RAG evaluation article, and fixed mobile overflow found on Solutions and AI Automation. Added keyboard focus handling for the mobile menu and walkthrough dialog.
- The first definitive registry audit identified nine development-tool advisories. Compatible updates cleared the registry audit.
- The production build, lint, type checking and all four Playwright scenarios passed. Browser QA rendered 38 routes at four viewport widths, and the 10 representative axe scans reported zero violations.
- Verified the synthetic CRM backup, repeat import and rollback paths. Reviewed the 40 generated deployment traces for private files after narrowing runtime storage tracing. The scan found zero private references.
- Removed entrance animations that delayed the main content on Services and Contact. The final simulated mobile run scored 100 for performance and accessibility on Home, Services and Contact. The before-and-after measurements are in IMPROVEMENT_REPORT.md.
- Added a release runbook with hosting profiles, owner approvals, backup and rollback instructions. The repository remains on the local branch.
- 4 December 2026: Deployed to Vercel production.
  - All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), Playwright (4/4 passed), production build (54 pages generated).
  - Addressed five pre-deployment gaps: .env.example documented, IndexNow key configurable via env var, auth/CORS centralized in proxy.ts, production lead-storage warning added, hardcoded email fallbacks removed.
  - Deployment dpl_EWXZk9yAVhbRFHVPxxuVq3GVFcep ready on https://medhavya.com (production URL aliased).
  - Vercel deployment protection enabled (vercel_authentication).

## Site-wide spacing

- Standardized page introductions and section padding. Tightened the spacing around enquiry forms, portfolio and article layouts, legal pages, the private lead layout and the footer.
- Removed duplicated in-page anchor offsets. Before-and-after measurements and screenshots are in the ignored `test-recordings/spacing/` directory.
- Production build, lint, type checking and all four Playwright scenarios passed locally.

## Page motion

- Added shared page entrance and section heading animations. Kept the intro content visible on render and respected the browser’s reduced-motion setting.
- Verified all 38 public routes at four viewport widths. Production build, lint, type checking and all five Playwright scenarios passed locally.

## 5 December 2026 — Audit-driven improvements (from CURRENT_WEBSITE_AUDIT.md, PERFORMANCE_AUDIT.md, SECURITY_AUDIT.md, SEO_AUDIT.md)

- **A11Y-01 (P1) Contrast:** Darkened light-mode `--text-muted` (#55637a → #475569) and `--text-dim` (#526179 → #334155) in `app/globals.css` for WCAG AA contrast on light backgrounds.
- **A11Y-02 (P1) Inline links:** Added persistent underlines to all links on privacy, terms and refund pages so they don't rely on color alone.
- **PERF-01 (P1) Portfolio LCP:** Removed initial `opacity: 0` animation from `sections/portfolio/PortfolioHero.tsx` so the heading renders immediately.
- **SEC-08 (P1) Readiness check:** Added `/api/ready` endpoint that reports app, mail, and database subsystem health with 503 on degradation.
- **SEC-03 (P2) CSP hardening:** Moved full CSP from report-only to enforced on all routes; added `/api/csp-report` endpoint for violation monitoring with `report-uri` in production.
- **SEC-04 (P2) Chat privacy:** Added dismissible pre-entry privacy notice banner in the chat widget warning against sharing personal/confidential details; references the existing "New conversation" clear-history control.
- **SEO-03 (P3) Metadata lengths:** Trimmed titles and meta descriptions on 6 pages (careers, solutions, pricing, ai-automation, documentation, book-demo) to recommended character limits.
- **ARCH-01 (P2) CI:** Added `.github/workflows/ci.yml` running npm audit, typecheck, lint, build, and Playwright tests on push/PR.
- **ARCH-02 (P3) Unused code:** Deleted three unused hook modules (`useAnimatedCounter`, `useDomainLocale`, `useScrollProgress`) confirmed unimported anywhere.
- **SEC-07 (P3) JSON-LD:** Centralized JSON-LD rendering in `components/ui/json-ld.tsx` with script-boundary escaping; migrated all pages from inline `dangerouslySetInnerHTML` to the shared component.
- **ARCH-03 (P2) Runtime parity:** Added `vercel.json` and narrowed `engines.node` to `>=24` for local/production Node version alignment.

## 6 December 2026 — Audit-driven improvements (continued)

- **PERF-01 follow-up:** Portfolio hero heading renders immediately without initial opacity delay (completed in the P1 batch).
- **PERF-03 (P2) Video:** Added `preload="metadata"` to walkthrough `<video>` elements for deferred media loading.
- **JSON-LD migration:** All 20+ raw `application/ld+json` script usages across the app were migrated to the centralized `JsonLd` component with safe serialization.
- **AI-01 (P2) Assistant corpus:** Added curated `costs` and `integrations` knowledge entries to the offline assistant matcher and expanded the Playwright evaluation set with pricing and CRM integration questions. All five assistant scenarios pass.
- **DATA-01 (P2) Lead pagination:** Converted the lead listing query from offset-based paging to cursor-based keyset pagination (received_at + id), with the admin UI paginating through encoded cursors. All five Playwright scenarios pass.

## 4 December 2026: Deployed to Vercel production.

- All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), Playwright (4/4 passed), production build (54 pages generated).
- Addressed five pre-deployment gaps: .env.example documented, IndexNow key configurable via env var, auth/CORS centralized in proxy.ts, production lead-storage warning added, hardcoded email fallbacks removed.
- Deployment dpl_EWXZk9yAVhbRFHVPxxuVq3GVFcep ready on https://medhavya.com (production URL aliased).
- Vercel deployment protection enabled (vercel_authentication).

## 6 December 2026: Deployed to Vercel production (post-audit-improvements).

- Deployed dpl_73Fiyur8MonL1xptueVJyfGbDwhJ ready on https://medhavya.com (production URL aliased) with all audit-driven fixes in place.
- Code: A11Y contrast/links/LCP, SEC readiness, SEC CSP, SEC chat privacy, SEO metadata, ARCH CI/hooks/runtime, SEC JSON-LD, PERF video, and more.
- All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), Playwright (4/4 passed), production build (56 pages generated).

## 6 December 2026: Deployed to Vercel production (page motion verification).

- Deployed dpl_YypsHCBn5AsbUEELC5EbkaXK7Vct ready on https://medhavya.com (production URL aliased) with the final page motion test updates in place.
- Code: shared page entrance and one-time section motion via ClientProviders, reduced-motion and no-JavaScript coverage added to the Playwright suite.
- All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), production build (56 pages generated), Playwright (4/4 passed).

## 6 December 2026: Deployed to Vercel production (assistant corpus).

- Deployed dpl_27LJXaHwv9oykYVfbrEaGBQQxUJk ready on https://medhavya.com (production URL aliased) with the assistant corpus expansion (costs, integrations).
- Code: added curated `costs` and `integrations` knowledge entries to the offline assistant matcher and expanded the Playwright evaluation set with pricing and CRM integration questions.
- All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), Playwright (5/5 passed), production build (56 pages generated).

## 6 December 2026: Deployed to Vercel production (page-specific social previews).

- Deployed dpl_Hozmqv9A2UJzEu1j7QG3uNjtSU7R ready on https://medhavya.com (production URL aliased) with page-specific social preview images for services, products, product details, AI automation, blog, blog articles and portfolio.
- All verification checks passed before deploy: lint (exit 0), TypeScript (exit 0), Playwright (5/5 passed), production build (78 pages generated).

## 6 December 2026: Deployed to Vercel production (site-wide spacing).

- Deployed dpl_46HFvQwhuePPf3VR9GDKGtDxff ready on https://medhavya.com (production URL aliased) with the standardized page introduction and section spacing changes in place.
- Code: shared `.section`, `.page-intro`, `.page-content` spacing tokens applied across templates, legal pages, private lead layout and footer; verified with lint (exit 0), TypeScript (exit 0), production build (56 pages generated) and Playwright (4/4 passed).

## Horizontal spacing follow-up

- Widened the shared page layout, reduced side padding on smaller screens and aligned the About and Portfolio grids with the shared navigation and footer. Blog articles and policies keep readable line lengths.
- Playwright verified 38 public pages at five widths without horizontal overflow. At 1440px, the shared margins measured 36px per side, down from 140px. At 1920px, they measured 168px, down from 380px. See [Audit report](AUDIT_REPORT.md#horizontal-spacing-follow-up) for all five measurements.
- Lint, type checking, the production build and all five existing Playwright tests passed locally.

## Full-page spacing and side margin rollback

- Restored the previous horizontal margins and kept the tighter section, card and form spacing. Adjusted tablet product grids, mobile portfolio filters and the footer layout for the restored widths.
- Reused the shared heading animation on About so its sections and cards are present on the first render. Kept Portfolio and Testimonial transitions for subsequent interactions.
- Local production QA passed at six widths from 320px to 1920px across 38 public URLs, the 404 page and the leads dashboard using a synthetic fixture. Build, lint, type checking and all five Playwright tests passed.

## Favicon correction (11 December 2026)

- Replaced the starter favicon with the existing Medhavya icon and consolidated `/favicon.ico` under the App Router.
- Verified the branded icon on the running local development server and in Chrome on Home and Services in the production build. Lint, type checking, the production build and all five Playwright scenarios passed locally. Deployment was outside the scope of this update.

## GitHub and Vercel release (12 December 2026)

- Published `main` in `shivajitiwari1/medhavya` and deployed commit `858f8ac` to the existing Vercel project at `https://medhavya.vercel.app` from a clean GitHub checkout. Vercel requires GitHub write or admin access to switch the project's automatic deployment source.
- Lint, TypeScript, the production build, transfer budgets and all five Playwright scenarios passed. The npm advisory check reported zero vulnerabilities. See [Audit report](AUDIT_REPORT.md#github-and-vercel-release-12-december-2026) for coverage.

## Live design review (12 December 2026)

- Checked both public URLs at six widths in light and dark themes. The layouts fit the tested viewports. The review found targeted improvements in color contrast, mobile floating controls, enquiry form placement and the homepage dashboard preview.
- The mobile menu, Escape focus return, theme toggle and ERP filter worked on both URLs. See [Audit report](AUDIT_REPORT.md#live-design-review-12-december-2026) for measurements and coverage.

## Design fixes and Directors page (12 December 2026)

- Corrected the audited contrast issues, moved support controls out of the mobile content area, brought both enquiry forms forward and simplified the homepage preview with a working sample chart.
- Added `/directors` with Shivaji Tiwari's cropped portrait and résumé-based profile. The About page and company footer link to it.
- All local release checks and seven Playwright scenarios passed. See [Audit report](AUDIT_REPORT.md#design-fixes-and-directors-page-12-december-2026) for measured results.
- Deployed commit `446a1a1` to `https://medhavya.vercel.app` and verified the live Directors page, portrait and mobile changes in Chrome. The production health check passed. Mail is unconfigured in this Vercel project.

## AI Lead Assistant hero screenshot (12 December 2026)

- Replaced the hero mockup with the supplied AI Lead Gen website screenshot. The preview preserves its desktop placement and stacks on phones. A link opens the full capture.
- Passed lint, type checking, the production build, transfer budget checks and all eight Playwright scenarios. See [Audit report](AUDIT_REPORT.md#ai-lead-assistant-hero-screenshot-12-december-2026) for coverage.

## GitHub main sync and Vercel release (12 December 2026)

- Replaced the unreachable `shivajitiwariint-AI/medhavya` origin with `shivajitiwari1/medhavya` and published `main` at `079c3c4`, two commits ahead of the previous remote head `438a986`.
- Re-ran local release checks before publishing: lint, type checking, the 79-page production build, 16 transfer budgets, zero-vulnerability npm audit and all eight Playwright scenarios passed. See [Audit report](AUDIT_REPORT.md#github-main-sync-and-vercel-release-12-december-2026) for coverage.
- Deployed the same source to the existing `medhavya` Vercel project at `https://medhavya.vercel.app` and verified the live site. Deployment identifiers and live checks are recorded in the audit report.
- Mail and database storage remain unconfigured in this Vercel project, so the readiness endpoint reports a degraded state. The public site, health endpoint and all 39 sitemap routes responded normally.

## AI Lead Assistant screenshot slider (12 December 2026)

- Replaced the single hero capture with a three-slide slider: the landing page, the sign-in screen and the leads workspace. The tall landing page pans from top to bottom while the active slide is shown.
- Added previous/next buttons, position dots, keyboard arrow navigation, hover and focus pause, an explicit pause control and a static reduced-motion fallback. Each slide opens its full-resolution image, and a website link sits directly below the slider.
- Verified the three slides at 390px and 1440px. Lint, type checking, the 79-page production build, 16 transfer budgets, the zero-vulnerability audit and all eight Playwright scenarios passed. See [Audit report](AUDIT_REPORT.md#ai-lead-assistant-screenshot-slider-12-december-2026) for coverage.
- Deployed commit `2d955ac` to `https://medhavya.vercel.app` as `dpl_5FzmsCCbfwUVWu64uBUy3kZhXsfz` and verified all three slides, their full-image links, the website link below the slider and the production pan animation in Chrome.

## Sunrise Daycare portfolio entry (12 December 2026)

- Added `https://sunnytotsdaycare.com/` (branded Sunrise Daycare) to the client portfolio as a web project with a 16:9 homepage capture, the site's published description and a live preview link.
- Verified the card at 390px and 1440px and added a prerendered-HTML assertion for the title, thumbnail and URL. Lint, type checking, the 79-page production build and all eight Playwright scenarios passed. See [Audit report](AUDIT_REPORT.md#portfolio-addition-sunrise-daycare-12-december-2026) for coverage.
- Deployed commit `25ef7eb` to `https://medhavya.vercel.app` as `dpl_4EHpERqhmeTt858WTyqo8ncXYdim` and verified the live card, thumbnail and live-preview link at mobile and desktop widths.
