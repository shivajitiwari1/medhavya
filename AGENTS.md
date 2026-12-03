# Medhavya repository

- Read WEBSITE_IMPROVEMENT.md before broad website changes. Keep public routes, contact channels and working product and portfolio interactions intact.
- Work on a local branch. Keep unrelated edits intact. Obtain owner approval before pushing code, deploying to production, purchasing services or making destructive migrations.
- Use the Next.js App Router, React and TypeScript already in the project. Keep public content in the existing data modules and secrets and lead records server-side.
- Use local QA and mock mail with synthetic test records. Keep secrets, runtime lead storage, browser traces and test screenshots out of version control.
- Verify business claims and publication rights with the owner before publishing new claims or client evidence.
- Run lint, type checking, a production build and relevant browser tests. Record actual coverage, results and limitations in AUDIT_REPORT.md and PROGRESS.md.

<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
