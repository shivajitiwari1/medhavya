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
