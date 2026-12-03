# Medhavya SEO audit

3 December 2026 · Application revision `7937fd7` · Technical crawl and content review

## Measured checks

| Check | Local result |
| --- | --- |
| XML sitemap | 38 unique indexed marketing URLs. All returned 200. |
| Indexable page metadata | All 38 had one H1, a title, a description, a matching canonical, an Open Graph image and Twitter card metadata. The Playwright suite checked title and description uniqueness. |
| Internal routes and anchors | No broken document links or anchors observed from the rendered desktop pages. |
| Index controls | Sitemap, robots and social image returned 200. API/admin responses carried private/no-store and noindex/nofollow. A missing route and a missing service slug returned 404. |
| JSON-LD | Scripts parsed successfully across the crawl. Organization appeared on all 38 pages, BreadcrumbList on 33, Service on 15, Article on six and SoftwareApplication on two. |
| Social images | The crawl found one shared Open Graph image URL. |
| HTML copy lengths | Titles ranged from 25 to 85 characters. Descriptions ranged from 68 to 203. |
| Images | Every `img` observed had an alt attribute. The audit did not assess the editorial quality of every alt description. |

The successful checks establish local technical eligibility signals for discovery. The full crawl ran on `73a8026` and the live revision retains the same public rendering code. Public production checks confirmed the 38-entry sitemap, robots and key page responses. Google indexing, live rich results, keyword demand, ranking, Search Console ownership and field results were unavailable. The 17 existing external portfolio destinations were inventoried without functional checks.

## Findings

| ID | Severity | Affected file | Evidence | Business impact | Recommended solution | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| SEO-01 | Medium | `lib/seo.ts`, `app/opengraph-image.tsx`, page metadata modules | Measured. One social image URL was returned across 38 pages, including six articles and three product details. | Shared links lose page-specific context and distinctiveness. | Create branded, page-specific previews for priority services, products, case studies and articles. Keep the shared image as a fallback. | P2 |
| SEO-02 | Medium | `app/layout.tsx`, `lib/site.ts`, `lib/seo.ts` | Reviewed. Organisation JSON-LD uses the legal name, a founding year, contact channels and profile links. The supporting records, ownership and publication approvals were unavailable. | A stale or unverifiable entity detail creates inconsistent credibility signals. | Verify the business identity and public profiles with the owner. Use a single source for verified organisational fields and validate eligible pages with Google’s tools. | P1 before expanding claims |
| SEO-03 | Low | `app/blog/[slug]/page.tsx`, `app/services/[slug]/page.tsx`, `lib/seo.ts` | Measured title and description lengths extend to 85 and 203 characters. Search snippets and query CTR were unverified. | Long titles or descriptions can lose important details in some displayed snippets. | Lead with page-specific intent and trim low-information wording. Judge changes using Search Console impressions and clicks once access is available. | P3 |
| SEO-04 | Medium | `data/portfolio.ts`, `sections/portfolio/PortfolioGrid.tsx`, `data/servicePages.ts` | Reviewed. Portfolio content has a single index and videos. It lacks individual approved case studies with clean search landing URLs. | Relevant proof is harder to surface from search, service pages and social sharing. | Publish permissioned case studies with individual URLs, descriptive titles, tested internal links and evidence-backed project details. | P2 |
| SEO-05 | Medium | `app/sitemap.ts`, `app/robots.ts`, `app/api/indexnow/route.ts`, `docs/release-operations.md` | Reviewed and measured locally. IndexNow is protected and the sitemap is valid. Search Console access, submission outcomes, coverage and geographic demand were not reviewed. | Indexing problems and poor query fit may remain invisible. | Confirm verified property access, submit the sitemap through the approved account and review coverage, canonical selection and query trends monthly. | P2 |
| SEO-06 | Low | `app/api/indexnow/route.ts`, IndexNow verification file under `public/` | Reviewed. The live code accepts an environment override for the public IndexNow key. The existing verification file represents the default key. The external submission path was untested. | Setting a new key without publishing its matching file can prevent successful IndexNow verification. | Treat key and verification-file changes as one release step and check the public verification response before submitting. | P2 when rotating the key |

Use the Google Search documentation for sitemap, structured data and snippet validation. Report only the observations from verified accounts. [Google Search Central](https://developers.google.com/search/docs)

Local crawler responses and page metadata are recorded in the audit evidence. [Browser audit](test-recordings/enterprise/current-audit/browser-audit.json)
