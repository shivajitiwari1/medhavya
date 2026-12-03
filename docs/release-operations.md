# Release and operations

## Choose a hosting profile

- **Existing Vercel profile.** Use Node.js 24 and the existing SMTP or approved webhook integration. Keep `LEAD_DATABASE_PATH` unset. Local SQLite and JSONL files require a persistent writable volume. Form retries are deduplicated within one instance for ten minutes in this profile. A CRM integration should also deduplicate using its own durable key.
- **Single-host CRM profile.** Run the production build with a private persistent volume and restricted filesystem permissions. Set `LEAD_DATABASE_PATH` to a file on that volume. Route HTTPS through an ingress that overwrites the configured trusted IP header, limits request sizes and enforces distributed rate limits if running multiple instances. SQLite WAL mode requires storage with local filesystem locking.
- **Multi-instance CRM.** Approve a shared transactional database and identity provider before enabling the CRM across hosts. The SQLite profile and per-process abuse limits were designed and tested on a single host.

## Stage the release

1. Run `npm ci`, lint, type checking, build and Playwright on the release revision. Run `npm audit` against the registry.
2. Use an access-controlled staging URL and set `MAIL_MODE=mock`. Verify `/api/health`, both enquiry forms, role boundaries, no-store headers, the contact details and the approved robots policy. Use a fresh staging database and synthetic records.
3. Confirm the legal entity and privacy copy, service scope, existing testimonials and portfolio permissions, enquiry inboxes and retention policy with the owner. Use Search Console’s domain verification and submit `https://medhavya.com/sitemap.xml` only after approval. Check canonical URLs, coverage and Core Web Vitals after indexing.
4. Keep external analytics and model hosting disabled until an owner approves their data handling and costs. The optional first-party CRM conversion counters store daily totals and use the submitted source label to count requests. Counters are directional and can include automated traffic.
5. After owner approval, take a backup for the CRM profile, deploy the reviewed artifact and monitor the health route, notification failure events, form volume and 4xx/5xx trends. Make a real enquiry only through an approved recipient and process.

The application emits structured failure events with reference IDs and omits request bodies. Configure host and proxy log retention separately. The enforced CSP protects framing and embedding. Review compatibility with the broader report-only policy in staging.

## CRM access

Open `/admin/leads` over HTTPS. The admin can search, filter, change status, add notes and export. A separately configured reviewer can search, filter and inspect requests and history. The manager uses HTTP Basic credentials scoped to the application origin, requires origin validation for writes and returns private, non-cacheable responses.

Restrict the admin path at the ingress to authorized staff. Provide individual access and revocation through approved identity infrastructure before broadening staff access. Shared role credentials attribute actions to the role. Use a browser profile reserved for the admin session and close it when finished.

## Backup, import and restore

Protect exports and backups as enquiry data. Encrypt the volume and backup destination at the infrastructure layer. Take an online backup to a new file using SQLite’s backup API.

```sh
node scripts/lead-data.mjs backup /var/data/medhavya/leads.sqlite /secure-backups/leads-release.sqlite
```

To migrate prior JSONL records, preserve the source files, initialize the new CRM database through the application, and import one file at a time during a maintenance window. The import keeps existing IDs and rolls back the entire file if validation fails.

```sh
node scripts/lead-data.mjs import-jsonl /var/data/medhavya/leads.sqlite /secure-import/leads-2026-11.jsonl
```

Verify the counts and a sample of records in a private staging copy. To restore, stop writes, preserve the current database and WAL files, validate a backup in a fresh database path, and point the application at that path. If code rollback is required, redeploy the previous approved artifact and keep the new database available for lead reconciliation.

Before production, approve retention windows for active, lost and completed enquiries. Apply approved deletion requests across CRM records, exports, inboxes, integrations and backup recovery procedures. Audit notes can also contain personal data. Establish an operator and access register for backups and exports.

## Optional assistant

Without a configured model, Medha finds and cites curated public site content. The optional extractive retrieval path lets the mock or Ollama provider select an approved excerpt from up to three results. The application returns only text and links from approved sources. Unsupported or private requests fall back to a contact option.

For Ollama, review the model licence, run it on the same host, configure `AI_ASSISTANT_PROVIDER=ollama` and test the evaluation set and timeout path. Vercel does not reach a developer’s local Ollama instance. The legacy Groq adapter requires an explicit provider selection and per-request external consent. The built-in widget keeps its questions on the site server and does not send that consent.
