# Medhavya

The Medhavya marketing site combines product and service discovery, a portfolio, technical articles and consultation requests. It uses Next.js App Router, React, TypeScript and Tailwind CSS.

## Run locally

Use Node.js 24 LTS or Node.js 22.16+. The production build uses bundled fonts.

```sh
npm ci
npm run dev
```

The development site runs at `http://localhost:3000`. Use [.env.example](.env.example) as the configuration reference. Set `MAIL_MODE=mock` in local or staging environments that use synthetic submissions. Mock mode uses an in-process transport and suppresses the lead webhook.

## Verify changes

```sh
npm run lint
npm run typecheck
npm run build
npx playwright-core install chromium
npm test
```

The Playwright suite launches the production build at `127.0.0.1:3419` with isolated synthetic data and mock mail. Set `QA_BROWSER_PATH` to an installed Chromium-based executable to reuse it. Screenshots, metadata and accessibility output are in the ignored `test-recordings/enterprise/after/` directory.

## Operate the website

| Setting | Purpose |
| --- | --- |
| `CONTACT_EMAIL`, `LEAD_NOTIFICATION_EMAIL` | Approved inboxes for contact and demo requests |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Existing SMTP transport. Gmail fallback is available using `GMAIL_USER` and `GMAIL_APP_PASSWORD`. |
| `MAIL_MODE` | Set to `mock` for isolated tests and previews. Live environments use configured SMTP. |
| `LEAD_DATABASE_PATH` | Optional SQLite file on a private persistent volume. Enables durable idempotency, lead management data and aggregate conversion counts. |
| `LEAD_ADMIN_PASSWORD`, `LEAD_REVIEWER_PASSWORD` | Separate high-entropy secrets of at least 24 characters for the `admin` and optional `reviewer` accounts. |
| `LEAD_STORAGE_DIR`, `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | Optional existing JSONL and CRM delivery paths. Treat both as personal data stores. |
| `TRUSTED_CLIENT_IP_HEADER` | Single-IP header set and overwritten by a trusted ingress. On Vercel the default is `x-vercel-forwarded-for`. |
| `AI_ASSISTANT_PROVIDER` | Defaults to disabled model selection. The public curated site guide remains available. Use `mock` in QA or `ollama` with an approved local model. |
| `OLLAMA_MODEL`, `OLLAMA_CHAT_URL` | Optional model name and loopback chat URL. The default URL is `http://127.0.0.1:11434/api/chat`. |
| `GOOGLE_SITE_VERIFICATION`, `INDEXNOW_SECRET` | Optional Search Console verification and authenticated IndexNow submission. |

Configuration and lead files belong outside publicly served directories. Keep production secrets in the hosting environment. See [Release and operations](docs/release-operations.md) for staging, rollout, approval, backup and rollback.
