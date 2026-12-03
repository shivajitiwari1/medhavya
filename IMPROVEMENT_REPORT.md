# Medhavya website improvement report

Local release candidate on `codex/enterprise-website`, 3 December 2026.

## Before and after

| Area | Before | After |
| --- | --- | --- |
| Conversion | Homepage led with products. Contact and demo used separate delivery workflows. | Consultation and service discovery lead the homepage. Both forms share validation and delivery, describe their data use, and include optional project timing and budget. The CRM shows first-party aggregate consultation clicks and attributed requests. |
| Lead operations | SMTP, optional JSONL and a webhook, with no browser retry protection or staff interface. | Optional SQLite stores enquiries and deduplicates retries across processes using the same file. Staff roles control search, status, notes, audit history and CSV export. The existing SMTP, JSONL and webhook paths remain configurable. |
| Accessibility | Mobile launcher lacked an accessible name. Keyboard focus and responsive card overflow had gaps. | Named launcher, skip link, native video dialog, keyboard menu focus, bigger testimonial controls, improved contrast and responsive card layouts. |
| SEO | 37 indexed URLs, five incomplete social previews, sitemap timestamps from build time and a separate IndexNow list. | All 37 existing URLs plus one technical article. Shared sitemap and IndexNow inventory, real article dates and complete social previews. |
| Performance | The build fetched Google Fonts. The root loaded a splash, custom cursor and global smooth scrolling. | Bundled Geist fonts support offline builds. Browser-native scrolling is used and Medha loads on demand. |
| Security | JSON endpoints mainly trusted Content-Length. SMTP and assistant failures could include upstream details in logs. | Enforced streamed body limits, bounded rate state, trusted ingress header configuration, private CRM responses, origin checks, limited structured logs and runtime data excluded from output tracing. |
| Assistant | Server sent conversation history to an external model when a key was present. | The default site guide uses curated answers. Optional model selection sees one question and up to three public excerpts, and can return only the ID of an approved excerpt. |

## Mobile performance

Lighthouse 13.7.0 used headless Microsoft Edge, simulated mobile throttling and loopback production servers. The baseline used Webpack with its original fonts. The release candidate used Turbopack and bundled Geist.

| Page | Performance | Accessibility | LCP | Total blocking time | CLS |
| --- | --- | --- | --- | --- | --- |
| Home | 100 → 100 | 85 → 100 | 1.36 s → 1.15 s | 52 ms → 85 ms | 0 → 0 |
| Services | 93 → 100 | 90 → 100 | 3.17 s → 0.92 s | 53 ms → 43 ms | 0 → 0 |
| Contact | 89 → 100 | 91 → 100 | 3.77 s → 0.91 s | 65 ms → 31 ms | 0 → 0 |

Best Practices and SEO scored 100 on all three release pages. Services and Contact render their opening content on the server after the first measurements identified delays from entrance animations. Homepage blocking time increased by 33 ms in the comparison. The timings are lab observations. Field p75 LCP, INP and CLS remain unmeasured.

## Evidence

- Production build, ESLint, TypeScript and all four Playwright scenarios passed. The suite rendered 38 indexed pages at 360, 768, 1024 and 1440px, for 152 viewport checks. It checked titles, descriptions, canonicals, Open Graph images, H1s, internal links, horizontal overflow and uncaught browser errors.
- Axe found zero violations in 10 dark-theme scans covering Home, Services, Portfolio, Contact and Book Demo at 360px and 1440px. Playwright also checked keyboard navigation and focus restoration. Assistive-technology and full light-theme conformance remain unverified.
- Synthetic form checks covered consent, conversion attribution, concurrent submissions, conflicting keys, streamed body limits, rate limiting, CRM authorization, status, notes, audit history and CSV export.
- Five assistant cases passed with mock model selection. Two questions returned relevant cited sources and three unsupported or private requests returned a staff contact option. Local API response times were 2–3 ms in this run.
- The registry audit returned zero known advisories. A scan of 40 generated Next.js file traces found zero references to the checked private paths. Backup, repeat JSONL import and transaction rollback passed with a synthetic database.
- The screenshot comparison covers Home, Services, Portfolio, Contact and Book Demo at 360px and 1440px. Browser screenshots, route checks, axe output and raw Lighthouse reports are under `test-recordings/enterprise/`, which Git ignores. [Homepage before](test-recordings/enterprise/before/home-360.png), [Homepage after](test-recordings/enterprise/after/home-360.png)
- The release runbook covers staging, credential configuration, smoke checks, backup, migration and rollback. [Release and operations](docs/release-operations.md)

## Release limits

- Production approval covers the privacy copy, legal and registration details, publication rights, notification inboxes, retention, analytics and any live model integration.
- SQLite CRM requires a private persistent volume with local locking. The existing Vercel profile can use its approved SMTP or CRM webhook. Shared rate limiting, shared database infrastructure and per-person staff identity require an approved deployment design.
- Browser checks use synthetic leads and a mock mail transport. Live SMTP, webhook, third-party destinations, external AI providers, Search Console verification and field Core Web Vitals require their respective environments or owner access.
