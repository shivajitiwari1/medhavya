# Medhavya website audit

Baseline taken from the local checkout on 3 December 2026. The current stack is Next.js 16.4.6, React 19.1, TypeScript 5 and Tailwind 4. The repository contains Vercel configuration metadata, SMTP and optional webhook integrations, and JSONL lead storage. No authentication provider, admin UI, database migration system or shared rate limiter was identified.

## Baseline inventory

| Entry points | Existing behavior |
| --- | --- |
| Home, About, Services, Solutions, AI Automation | Navigation, product and service discovery, industry links, delivery process, FAQs and enquiry links |
| Products, Pricing, Book Demo | Product previews, plan and demo links, interest prefill, consent and campaign attribution |
| Portfolio | Category filters, screenshots, video walkthroughs and external project links |
| Blog, Documentation, FAQ, Careers | Article categories, reading progress and sharing, implementation guides, accordion and email application link |
| Contact, Privacy, Terms, Refund | Enquiry form, direct contact options and legal content |
| Product, AI automation, service and article details | 3 product, 4 automation, 8 service and 5 article URLs from repository data. Together with 17 index and policy pages, the baseline sitemap contained 37 URLs. |
| Metadata routes | Sitemap, robots, manifest, favicon/icon, social image and security contact |
| API | POST contact, leads and chat. Authenticated GET IndexNow. No signed-in visitor or editor roles |

## Prioritized findings

| Priority | Baseline evidence | Acceptance |
| --- | --- | --- |
| P1 | Public JSON endpoints check Content-Length before parsing. Streamed bodies can exceed the advertised limit. Rate limiter maps can grow with fresh keys. | Bound actual bytes and limiter state, verify rejection without external calls. |
| P1 | Separate form handlers send email and demo submissions optionally append JSONL. Neither flow protects retries and production can run email-only. No lead lifecycle, private CRM or audit history exists. | Store accepted requests durably where configured, deduplicate browser retries, restrict CRM operations, test both forms using mock mail. |
| P1 | The chatbot sends questions and supplied history to Groq when a key is present. Its keyword fallback can match unrelated questions. | Keep assisted generation opt-in and use bounded, attributable public sources with a safe handoff. |
| P2 | Home opens with product-first CTAs. A blocking client splash, custom cursor and global scroll interception add work before engagement. | Put consultation and service discovery first, preserve product paths and use browser-native navigation. |
| P2 | Root fonts are fetched at build time. The sitemap labels most entries as newly modified on every build. IndexNow submits a separate, incomplete route list. | Build offline and use one route inventory for indexing. |
| P2 | FAQ, Careers, Privacy, Terms and Refund lacked Open Graph images. Solutions overflowed at 360px and AI Automation overflowed at 768px during the responsive review. | Check metadata, headings, internal links and viewport width on all indexed pages. |
| P2 | The mobile assistant launcher had no accessible name, testimonial selectors were undersized and a walkthrough did not reliably restore focus. | Run axe and keyboard interaction tests, including focus restoration. |
| P2 | Portfolio and testimonial content predates this work. Publication consent, legal information and contact ownership require owner evidence. | Preserve existing routes and document verification gates before production. |
| P3 | No reproducible project-owned end-to-end suite is declared in package scripts. | Cover every sitemap URL plus conversion, interaction and authorization paths locally. |

## Baseline checks

- ESLint and TypeScript completed with exit code 0.
- The initial production build failed while downloading Inter and Space Grotesk. An isolated baseline checkout subsequently built using Webpack with access to its existing Google Fonts, which provided the pre-change production benchmark.
- Playwright captured six baseline screenshots of Home, Contact and Book Demo at 360px and 1440px. These sample renders returned 200 and had one H1 each. The broader layout crawl covered all indexed URLs during implementation.
- Mobile Lighthouse performance was 100 on Home, 93 on Services and 89 on Contact. Services and Contact had lab LCP of 3.17 s and 3.77 s.
- The registry audit found nine advisories in development tooling, including a critical advisory for the Windows process launcher dependency. The final lockfile audit returned zero known vulnerabilities after compatible updates.
- See [Improvement report](IMPROVEMENT_REPORT.md) for the after measurements, evidence and release limits.

## Site-wide spacing follow-up

- Desktop sections previously used 120px of padding above and below their content. Shared section padding now scales from 44px on mobile to 64px on desktop. Page introductions, footers and templates with separate spacing rules use a tighter layout.
- Before-and-after Playwright measurements showed shorter main content on all 38 public pages and the 404 page at 360px and 1440px. Desktop home content fell from 13,953px to 12,485px.
- Three in-page navigation checks landed 96px from the top of the viewport, down from 192px, with the fixed header fully clear. The existing suite also passed at 360, 768, 1024 and 1440px.

## Page motion follow-up

- Page titles and selected intro visuals ease into place from a short vertical offset at full opacity. Section titles below the fold animate once as they come into view. Existing motion in the About page sections runs independently.
- Playwright checked title motion across 38 public routes and verified the reduced-motion setting, a one-time section entrance, and first-render visibility of the About heading with JavaScript disabled.
- Mobile Lighthouse lab scores were 99 on Home and 100 on Services and Portfolio. LCP was 1.18s, 0.91s and 0.91s respectively. CLS was zero on all three sampled pages.

## Horizontal spacing follow-up

This earlier pass raised the shared container cap from 1240px to 104rem with responsive side padding. It also aligned the About and Portfolio grids to the shared container. The following table records that pass before the owner requested the rollback below.

| Viewport width | Shared side margin before | Shared side margin after |
| ---: | ---: | ---: |
| 360px | 20px | 16px |
| 768px | 32px | 19px |
| 1024px | 40px | 26px |
| 1440px | 140px | 36px |
| 1920px | 380px | 168px |

Playwright measured 38 sitemap pages at all five widths against local production builds before and after the change. The updated layout had no document overflow or clipped page headings in 190 viewport checks. The measurements cover the shared navigation and footer edges. Individual reading columns and illustrations can have additional space. Screenshots of Home, About, Portfolio and Contact were checked locally at representative widths.

## Full-page spacing and side margin rollback

- Restored the 1240px container, original responsive side padding, and earlier content widths for About, Portfolio, article pages, and detail previews at the owner's request.
- Standardized vertical spacing across introductions, sections, heading groups, cards, forms and the footer. Between consecutive standard sections, the padding contributes 96px down from 128px at desktop widths and 72px down from 88px at phone widths.
- Full-page captures revealed that About cards and headings could render transparent until scrolled into view. The affected content now renders visibly from the server and About headings use the site's shared entrance animation. Portfolio cards and the first testimonial also render visibly before animation begins.
- Playwright checked all 38 sitemap URLs, the 404 page and the leads dashboard with a synthetic database at widths from 320px to 1920px. All 240 checks passed for heading clearance, restored gutters and document overflow. The footer demo link was clickable at each width. Build, lint, TypeScript and all five browser tests passed.

## Favicon correction (11 December 2026)

- The starter `app/favicon.ico` took precedence over the branded `public/favicon.ico`. The branded file now lives at `app/favicon.ico`, and Next.js generates the favicon link automatically.
- Chrome verified one versioned ICO link on Home and Services in a local production build. The linked ICO and direct `/favicon.ico` URL returned the branded bytes, and Chrome decoded all tab icon assets. The running `localhost:3000` development server also returned the branded bytes. Production hosting was outside this check.
- ESLint, TypeScript, the production build and all five Playwright scenarios passed. The suite covered 38 indexed pages at four widths and used mock mail and synthetic lead records.

## GitHub and Vercel release (12 December 2026)

- On Node.js 24.21.0, ESLint, TypeScript and the Next.js production build passed. The build generated 78 static pages. All 16 measured routes met their transfer budgets, and `npm audit --audit-level=moderate` reported zero vulnerabilities.
- All five Playwright scenarios passed against the local production build in Chrome. The suite checked 38 indexed pages at 360, 768, 1024 and 1440 pixels. The 10 axe scans reported zero violations.
- Playwright exercised navigation, portfolio controls, the consultation and demo forms, the private lead workflow and API validation. Form tests used mock mail and synthetic records. Production delivery and live lead storage were outside the local test coverage.
- The first GitHub Actions run passed the dependency audit, TypeScript, ESLint, build and transfer budget checks. Its browser step failed because the runner lacked Playwright's Chromium executable. CI now installs Chromium and its system dependencies before running the suite.

## Live design review (12 December 2026)

- Reviewed `medhavya.com` and `medhavya.vercel.app` in Chrome. Each URL received 96 layout checks across 12 representative routes, light and dark themes and widths from 320 to 1920 pixels. No tested page had horizontal overflow or a missing heading. The URLs serve different stylesheet assets and produced the same measured layout and accessibility findings.
- Axe ran on 12 routes at 390px and 1440px in both themes for each URL. It found contrast failures in 20 of the 48 scans on each URL across seven routes. Examples include white text on orange at 2.80:1, dark orange within the dashboard preview at 2.27:1, and light-theme blog labels as low as 3.02:1. Normal-sized text requires 4.5:1. Automated checks do not establish full accessibility coverage.
- At 390px, the first Contact and Book a Demo inputs sat 1,387px and 2,097px from the top. The assistant covered 29 × 34 pixels of the first portfolio card's Live Preview link at the sampled scroll position. The homepage Sales Activity chart rendered all seven bars at zero height. The mobile menu, Escape focus return, theme toggle and ERP filter worked on both URLs.
- Prioritize contrast, reposition fixed controls around content, bring enquiry forms earlier on mobile and simplify the dashboard preview at phone widths. This was a read-only review of the live UI. Forms were not submitted.

## Design fixes and Directors page (12 December 2026)

- At 390px, the first Contact field moved from 1,387px to 455px and the first Book a Demo field moved from 2,097px to 931px. The demo hero links directly to the form. Ask Medha is in the mobile header, and WhatsApp is in the menu. A Chrome hit test confirmed the sampled portfolio Live Preview link was clear of the controls. The homepage sample chart rendered seven visible bars.
- Axe found zero text-contrast violations in 52 local scans covering 13 routes at 390px and 1440px in both themes. The standard browser suite checked 39 indexed routes at 360px, 768px, 1024px and 1440px. All seven scenarios passed, including keyboard return from the assistant, portfolio controls, form submission with mock mail and synthetic records, and the new portrait crop.
- `/directors` includes a responsive crop of the supplied portrait and a profile based on the résumé dated 9 December 2026. The profile uses the résumé's professional headline. The About page, company footer and sitemap link to the page.
- ESLint, TypeScript, the production build and all 16 existing transfer budgets passed. Verification used the local production build. Hosted mail delivery and the rest of the site's accessibility require separate checks.

### Production verification

- Promoted release `446a1a1` on the existing Vercel project at `https://medhavya.vercel.app`. Vercel deployment `dpl_14GvPXWBvwcxAxLQbJX1rNPzVMFp` built 79 static pages from a standalone archive of the committed source.
- Chrome verified the live Directors page and portrait at 390px and 1440px, plus the seven dashboard bars, mobile assistant, Contact form placement and demo form link. The health endpoint and sitemap returned HTTP 200.
- The readiness endpoint reported unconfigured mail. The sitemap uses `medhavya.com` as its canonical origin. That domain is outside this Vercel project's domain assignments.

## AI Lead Assistant hero screenshot (12 December 2026)

- The AI Lead Assistant hero uses the supplied AI Lead Gen landing-page capture with a top-aligned crop and a link to the full image. The original image bytes match the supplied PNG.
- Chrome verified the image in the right column at 1440px and stacked below the content at 390px. The full image returned HTTP 200, and StockFlow kept its own preview. Lint, TypeScript, the production build, 16 transfer budget checks and all eight browser scenarios passed locally.
- The authenticated Vercel team can publish to `medhavya.vercel.app`. Vercel denied access to `medhavya.com` in that team.

## GitHub main sync and Vercel release (12 December 2026)

- Re-ran the local release checks on Node.js 24.21.0 at commit `079c3c4`. ESLint, TypeScript and the Next.js production build passed; the build generated 79 static pages. All 16 transfer budgets passed, `npm audit --audit-level=moderate` reported zero vulnerabilities, and all 8 Playwright scenarios passed against the local production build.
- Replaced the unreachable `shivajitiwariint-AI/medhavya` origin with the requested `shivajitiwari1/medhavya` and published `main` at `079c3c4`, two commits ahead of the previous remote head `438a986`.
- Deployed the same source as `dpl_CHwUfzjTwS3HZq1s3up2XQ7wzhfo`, aliased to `https://medhavya.vercel.app`. Vercel deployment protection remains enabled.
- Live checks returned HTTP 200 for the health endpoint and all 39 sitemap routes. Six representative routes rendered at 390px and 1440px with one main heading, no horizontal overflow and no page errors. The Directors portrait and AI Lead Gen hero image loaded when scrolled into view. The readiness endpoint returned 503 because mail and database storage are not configured in this Vercel project, consistent with earlier releases.

## AI Lead Assistant screenshot slider (12 December 2026)

- Replaced the single cropped hero capture with a three-slide carousel: the full landing page, the sign-in screen and the leads workspace. The tall landing capture pans from top to bottom; the wide captures use cover and contain fits inside the same rounded card.
- Each slide links to its full-resolution PNG. The card footer links to the current full screenshot, and a website link to `https://ai-lead-generation-lac.vercel.app/` sits directly below the slider. Previous/next buttons, position dots, keyboard arrow support, hover/focus pause and an explicit pause control are included. Reduced-motion users get a static first slide and no autoplay.
- Verified the three slides at 390px and 1440px, both full-image links and the live website link. The 39-route metadata and layout suite, 16 transfer budgets, zero-vulnerability audit and all eight Playwright scenarios passed. The animation test samples the pan transform at the top, middle and bottom of its 11-second cycle.
- Promoted commit `2d955ac` as Vercel deployment `dpl_5FzmsCCbfwUVWu64uBUy3kZhXsfz`, aliased to `https://medhavya.vercel.app`, with deployment protection still enabled.
- Live verification at 390px and 1440px confirmed all three slides activate and navigate, each full-resolution PNG returns HTTP 200, the website link sits below the slider and points to `https://ai-lead-generation-lac.vercel.app/` (HTTP 200), and the page has no horizontal overflow. The production pan animation moves from top to bottom and the pause control is present. The health endpoint returned HTTP 200; the readiness endpoint still reports mail and database storage as unconfigured.

## Portfolio addition: Sunrise Daycare (12 December 2026)

- Added the `sunnytotsdaycare.com` website to the client portfolio as a web project. The live site is branded Sunrise Daycare and describes a play-based daycare and kindergarten for children aged 12 months to 5 years in Ghaziabad. The entry uses that published name, description and live URL.
- Captured a 1280×720 (16:9) homepage thumbnail and verified the card in the third grid position at 1440px and in the stacked layout at 390px. The tech labels use the verified Next.js and Vercel response headers.
- The prerendered portfolio HTML includes the project title, thumbnail and live URL. Lint, TypeScript, the 79-page production build and all eight Playwright scenarios passed locally.
- Promoted commit `25ef7eb` as Vercel deployment `dpl_4EHpERqhmeTt858WTyqo8ncXYdim`, aliased to `https://medhavya.vercel.app`.
- Live verification at 390px and 1440px confirmed the Sunrise Daycare card, its loaded thumbnail, the `https://sunnytotsdaycare.com/` live-preview link and no horizontal overflow. The portfolio HTML and thumbnail returned HTTP 200, and the linked site returned HTTP 200.
