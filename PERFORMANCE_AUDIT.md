# Medhavya performance audit

3 December 2026 · Local browser and production-build measurements

## Mobile lab results

Lighthouse 13.7.0 used headless Microsoft Edge and simulated mobile throttling against loopback Next.js production server responses. The sampled pages used the same public rendering code as the current production revision. Transfer is the observed page waterfall, rounded to KiB. The walkthrough videos were closed during these samples.

| Page | Performance | FCP | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 99 | 1.14 s | 1.14 s | 114 ms | 0 | 595 KiB |
| Services | 100 | 0.91 s | 0.91 s | 34 ms | 0 | 604 KiB |
| Contact | 100 | 0.91 s | 0.91 s | 17 ms | 0 | 498 KiB |
| Portfolio | 91 | 0.91 s | 3.56 s | 20 ms | 0 | 610 KiB |
| Book Demo | 100 | 0.91 s | 0.91 s | 17 ms | 0 | 511 KiB |

All sampled routes passed the local lab performance score target of 90. Portfolio exceeded 2.5 seconds for simulated LCP in this run. Its heading was the identified LCP element. Lighthouse TBT is a lab measure. Field LCP, INP and CLS at the 75th percentile were unavailable. [Core Web Vitals thresholds](https://web.dev/articles/vitals)

## Findings

| ID | Severity | Affected file | Evidence | Business impact | Recommended solution | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| PERF-01 | Medium | `sections/portfolio/PortfolioHero.tsx` | Measured. Portfolio LCP was 3.56 s and Lighthouse identified the H1. Reviewed. The hero starts at opacity zero and a client animation reveals it. The animation is a plausible contributor. | Visitors on slower devices can wait to see the primary project evidence heading. | Render the opening content immediately on the server. Keep any decorative animation separate and remeasure the same page in repeated mobile runs. | P1 |
| PERF-02 | Medium | `components/ClientProviders.tsx`, `components/Navbar.tsx`, `app/layout.tsx`, `sections/portfolio/PortfolioGrid.tsx` | Measured. The Portfolio waterfall transferred approximately 257 KiB of JavaScript and 140 KiB of fonts. Local TBT was low there. Root interactivity and the portfolio motion grid are candidates for profiling. | More bytes can delay engagement on constrained devices, even when local Lighthouse reports good blocking time. | Set route-level transfer budgets. Profile hydration and font use before reducing global client imports or deferring animations. | P2 |
| PERF-03 | Low in initial-page tests | `public/videos/`, `components/VideoModal.tsx`, `components/BrowserFrame.tsx` | Measured on disk. The 17 walkthroughs total 30,783,921 bytes. The largest is 6,067,695 bytes. The Portfolio first-load waterfall transferred zero media bytes. Playback performance was unverified. | Initial navigation remains light relative to the media library. Playback can consume substantial bandwidth and startup time once opened. | Keep media deferred, validate startup and playback for the larger files and optimize the largest clips for mobile where the walkthrough remains useful. | P2 |
| PERF-04 | Medium | `docs/release-operations.md`, production configuration | Reviewed. The audit has local lab results and public availability samples. It has no verified RUM dashboard, CrUX sample, regional response-time history or performance alert thresholds. | Cold starts and real device or network degradation can remain invisible in local tests. | Set per-route budgets in CI and add privacy-minimizing field measurement or verified CrUX reporting. Review performance from representative client regions. | P2 |

## Reliability and scaling boundaries

- The production build runs with bundled fonts. Static marketing pages share a server-rendered shell and interactive modules support theme, navigation, search, forms and media. The assistant loads on demand.
- Repeatable local tests and a healthy public smoke check establish availability at check time. No uptime commitment, sustained load test, mail throughput target or recovered hosted failure was verified.
- The lead database is designed for a single host. Database query plans, webhook delivery latency and production email latency need realistic volume testing as part of the lead-readiness work. [Current audit](CURRENT_WEBSITE_AUDIT.md)

## Raw evidence

[Home](test-recordings/enterprise/current-audit/lighthouse-mobile-home.json) · [Services](test-recordings/enterprise/current-audit/lighthouse-mobile-services.json) · [Contact](test-recordings/enterprise/current-audit/lighthouse-mobile-contact.json) · [Portfolio](test-recordings/enterprise/current-audit/lighthouse-mobile-portfolio.json) · [Book Demo](test-recordings/enterprise/current-audit/lighthouse-mobile-book-demo.json)
