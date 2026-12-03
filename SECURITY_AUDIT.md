# Medhavya security audit

3 December 2026 · Application revision `7937fd7` · Defensive source review and synthetic local checks

Scope covers the Next.js application, public APIs, optional lead database and admin, mail and webhook adapters, assistant, and deployment configuration in the repository. No production enquiries, intrusive scans, secret values, unrelated files or Vercel environment values were collected.

## Verified controls

- The local smoke suite confirmed a 400 for invalid enquiries, a 413 for oversize JSON including a chunked request, 429 with a retry interval, and a conflict for a reused idempotency key with changed data. It also confirmed unauthenticated and reviewer restrictions and origin checks for admin changes.
- CRM writes use prepared SQLite statements. Status changes and their audit entries run in one transaction. CSV cells are quoted and potentially executable spreadsheet formulas are prefixed. The optional manager has a no-store/noindex policy and closes by default when settings are missing.
- Mail requires TLS in SMTP mode and disables Nodemailer file and URL access. The live revision uses configured senders and recipients in place of hardcoded mail fallbacks. Webhook and assistant requests have timeouts and disallow redirects. Failure events use generated references and omit form and provider payloads.
- The Next.js configuration applies HSTS, MIME sniffing protection, frame rules, an origin policy and private API/admin response headers. The live proxy applies the origin check to API routes in addition to handler checks. Secret and data paths are excluded from file tracing. The earlier trace check on the base revision found zero of the checked private paths across 40 trace manifests.
- The advisory registry returned zero known vulnerabilities for the audited lockfile on the audit date. This is a point-in-time dependency check. It does not test deployment settings, vendor accounts or unpublished advisories.

## Findings

Priority P1 means address before relying on the affected workflow for production or sensitive data. P2 is the next hardening cycle. P3 is a follow-up.

| ID | Severity | Affected file or setting | Evidence | Business impact | Recommended solution | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| SEC-01 | High for a scaled deployment | `lib/security.ts`, `lib/lead-route.ts`, `app/api/chat/route.ts`, `proxy.ts` | Counters are process-local. Clients without a validated trusted header share the unknown bucket. The repository cannot establish which distributed controls are active at the edge. | Quotas can vary between instances. Bursts and bots can consume form or mail capacity. Legitimate visitors may share a blocked bucket if the ingress is configured incorrectly. | Enforce shared ingress limits on enquiry, chat and admin routes. Verify the trusted header contract in staging. Keep per-process limits as a secondary control. | P1 |
| SEC-02 | High if CRM is enabled for staff | `lib/lead-admin.ts`, `proxy.ts`, `app/admin/leads/records/route.ts` | The optional CRM uses two shared HTTP Basic role passwords. Database audit entries identify the admin role. There is no per-person revocation or MFA in the application. Local role enforcement passed. Vercel has no configured SQLite path. | Shared credentials make staff offboarding and attribution difficult when multiple people handle lead data. | Keep the CRM restricted to a private staff network, then use named sessions from an approved identity provider with MFA, least privilege and per-person audit attribution. | P1 before enabling staff CRM |
| SEC-03 | Medium | `next.config.ts` | The enforcing CSP covers framing, embedding, form submission and base URLs. The broader resource policy is report-only and allows inline scripts. No report destination is defined. | An injection introduced in later content work has fewer resource restrictions, and report-only violations are hard to triage. | Inventory script and asset sources in staging, collect redacted policy reports, then test and enforce a stricter CSP while accounting for Next.js rendering. | P2 |
| SEC-04 | Medium | `components/Chatbot.tsx`, `lib/chatbot.ts`, `app/privacy/page.tsx` | The widget keeps recent messages in session storage. Sensitive-text filters run on the server after the message has been entered and may have been stored in the browser. The public policy mentions the chat session. | Visitors can leave sensitive text on a shared device during that tab session. The safety filter does not prevent local retention. | Give visitors a clearer pre-entry notice, minimize stored text, and offer a straightforward clear-history control before deploying any external model. Include shared-device and redaction tests. | P2 |
| SEC-05 | Medium | `lib/lead-route.ts`, `lib/mailer.ts` | A public enquiry can trigger a transactional acknowledgement to the submitted address. Honeypot and local rate limiting apply. The receipt body contains fixed copy and a reference. | Abuse can hurt sending reputation and legitimate enquiries if demand outgrows basic controls. | Add shared abuse monitoring, submission velocity checks, and owner-reviewed thresholds. Confirm the mailbox configuration and domain authentication with the mail operator. | P2 |
| SEC-06 | Medium | `lib/lead-database.ts`, `lib/leads.ts`, `scripts/lead-data.mjs`, `app/privacy/page.tsx` | Storage and export are available on a persistent host. The repository contains operational retention guidance but no enforced deletion schedule, retention classes or backup expiry. | Enquiries and notes can accumulate in the CRM, exports and backups. Privacy requests require manual reconciliation. | Obtain an owner-approved retention schedule and implement scoped deletion, backup expiry, restricted exports and verifiable deletion handling. | P1 before persistent lead storage goes live |
| SEC-07 | Low | `app/layout.tsx`, detail page modules, `lib/seo.ts` | JSON-LD scripts use inline serialization from repository-controlled content. No CMS or author-supplied script path was identified. The current JSON-LD parsed during browser QA. | Future editable text needs safe serialization before entering an HTML script context. | Use one JSON-LD component with script-boundary escaping and verify it when adding any CMS or external content source. | P3 |
| SEC-08 | Medium | `app/api/health/route.ts`, `lib/lead-route.ts`, `docs/release-operations.md` | Health reports application liveness, while SMTP and downstream failures are logged separately. Alert routing, log retention and uptime targets were unavailable for review. | A healthy public status can coexist with broken enquiry delivery, delaying detection. | Add a separate private readiness/operations check, delivery backlog alerts and agreed escalation ownership. | P1 |
| SEC-09 | Low | `public/.well-known/security.txt`, deployment configuration | A disclosure file is present. Its published contacts, expiry monitoring and owner response procedure have not been independently exercised. | Security reports can be missed if the contact or expiry lapses. | Assign a disclosure owner and add an expiry and contact check to release review. | P3 |

## OWASP coverage

| Area | Audit result |
| --- | --- |
| Broken access control and authentication | Local CRM role controls and browser origin checks passed. Shared roles and absent MFA limit production staff use. |
| Misconfiguration and cryptography | HTTPS/TLS and selected security headers are configured. Broader CSP enforcement, identity infrastructure and at-rest encryption are operational decisions. |
| Supply chain and integrity | Lockfile scanned successfully. No committed CI gate or signed artifact workflow was identified. The checks provide no guarantee about SaaS accounts or credentials. |
| Injection | Prepared queries, form validation, React output encoding and CSV escaping were reviewed. No exploitable injection path was confirmed. JSON-LD serialization requires safeguards as content sources expand. |
| Insecure design and exceptional conditions | Local request limits and transaction behavior passed. Shared abuse controls, outbox processing and failure observability need work. |
| Security logging and alerting | Structured failure events exist. Central alerting, alert response, formal incident recovery and independent penetration testing remain unverified. |

The review uses the OWASP categories as a checklist for application risks. Severity reflects the observed implementation and activation context. [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## Assistant and integration readiness

The public guide has curated source links, bounded retrieval and a deterministic fallback. Mock evaluation passed two supported and three unsupported/private questions. Provider selection permits a mock or loopback Ollama adapter and keeps the previous external adapter behind a provider setting and per-request consent. The browser widget omits that consent. Live model latency, relevance with a larger corpus, retention, and downstream SMTP and webhook guarantees remain unverified.
