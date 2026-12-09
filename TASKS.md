# Website improvement backlog

| Phase | Priority | Acceptance | Status |
| --- | --- | --- | --- |
| 1. Audit | P1 | Read the brief, inventory routes and integrations, record baseline checks and owner gates | Baseline recorded |
| 2. UX and content | P2 | Consultation-first home, service discovery, responsive layouts and preserved product and portfolio access | Verified locally |
| 3. SEO and accessibility | P2 | Accurate route inventory, stable canonicals, keyboard access and automated accessibility checks | Verified locally within documented coverage |
| 4. Lead management | P1 | Both forms, bounded validation, consent, retry handling, private lead lifecycle, notes, export and audit | Verified with synthetic data and mock mail |
| 5. Security and reliability | P1 | Bounded requests and limits, integration timeouts, no sensitive logs, health and operational guidance | Verified locally within documented coverage |
| 6. Optional assistant | P1 | Disabled-by-default model selection, public sources, safe fallback, mock and optional local adapter | Mock evaluation passed. Local Ollama runtime requires configuration. |
| AI-01 | P2 | Assistant evaluation corpus coverage for pricing, integrations and new topics | Added costs and integrations entries; five assistant scenarios passing. |
| DATA-01 | P2 | Cursor-based pagination for the private lead listing | Converted listing query to keyset pagination with cursor filter. |
| SEC-09 | P3 | Security.txt disclosure expiry monitoring | Expiry verified valid until 2027-12-31; no code change required. |
| 7. Release | P1 | Build, lint, types, Playwright, performance evidence, backup and rollback instructions | Local release candidate. Hosted staging and production approval pending. |
| Site-wide spacing | P2 | Align page spacing and keep headings and in-page links clear of the navigation | Verified locally across 38 public pages and the 404 page |
| Page motion | P2 | Add subtle, visible page entrances and one-time section motion with reduced-motion support | Verified locally across 38 public pages |
| Full-page spacing | P2 | Restore the original side margins, tighten vertical gaps and keep sections readable from first render | Verified with 240 viewport checks and five Playwright tests |

Owner approvals required before release include legal and privacy copy, publication rights for client evidence, notification recipients, analytics provider, any external AI hosting and production deployment.
