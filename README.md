# MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya) — AI automation, SaaS products and business software

Marketing site and demo-request system for **[medhavya.com](https://medhavya.com)**.
Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## What is inside

- **Marketing site** — home, products (StockFlow, AI Lead Assistant, Document AI), AI
  automation services, industry solutions, pricing, custom software services, portfolio,
  about, blog, documentation, FAQ, contact and legal pages.
- **Demo request form** — validated lead route that stores enquiries, sends an owner
  notification and a branded auto-reply over Hostinger SMTP, and supports optional webhook
  delivery and UTM tracking.
- **Medha chatbot** — a Groq-backed assistant grounded in the site's published products,
  availability, pricing, process and FAQ data, with a local keyword fallback when the API
  is unavailable.
- **SEO** — metadata and Open Graph images per route, JSON-LD (Organization, Service,
  Product, FAQ, Article, Breadcrumb), sitemap, robots and an IndexNow endpoint.
- **Design system** — dark-first glassmorphism with an orange/navy palette, light-mode
  support, motion, accessible focus states and reduced-motion handling.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site runs at <http://localhost:3000>.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Only `SMTP_*` and
`GROQ_API_KEY` are needed for email delivery and the live chatbot; everything else has a
sensible default.

| Variable | Purpose |
| --- | --- |
| `CONTACT_EMAIL` | Inbox that receives enquiries |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | Outgoing mail server (Hostinger: `smtp.hostinger.com`, `465`, `true`) |
| `SMTP_USER`, `SMTP_PASS` | Mailbox login. `SMTP_PASS` enables SMTP; without it Gmail fallback is used if configured |
| `SMTP_FROM` | Optional From address (defaults to `SMTP_USER`) |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Development fallback when SMTP is not configured |
| `GROQ_API_KEY` | Server-side Groq key for the chatbot |
| `GROQ_MODEL` | Groq model ID (default `openai/gpt-oss-120b`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, digits only |
| `LEAD_NOTIFICATION_EMAIL` | Optional owner-notification recipient (defaults to `CONTACT_EMAIL`) |
| `LEAD_STORAGE_DIR` | Persistent directory for JSONL lead storage in production |
| `LEAD_WEBHOOK_URL` | Optional CRM or automation webhook for new leads |
| `LEAD_WEBHOOK_SECRET` | Shared secret sent as `x-medhavya-lead-secret` |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console verification token |
| `INDEXNOW_SECRET` | Bearer token for `/api/indexnow`; the endpoint is disabled without it |

Secrets never reach the browser: `SMTP_PASS`, `GROQ_API_KEY` and the lead storage settings
are only read inside server routes.

## Scripts

```bash
npm run dev      # local development (Turbopack)
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
```

## Project structure

```text
app/            routes, metadata, API routes (leads, contact, chat, indexnow)
components/     shared UI (Navbar, Footer, DemoForm, ProductPreview, Chatbot, Logo, ...)
sections/       page-level composed sections
data/           canonical content: products, automation, solutions, pricing, portfolio, blog, chatbot
lib/            mailer, lead validation/storage, chatbot matching, system prompt, utilities
public/         images, client logos and portfolio walkthrough videos
```

Content lives in `data/`. Pricing is centralised in `data/pricing.ts`, so plan and package
changes flow to the pricing page, product pages and assistant prompt.

## Security

- Secrets are read only in server routes and never shipped to the browser.
- Public API routes require JSON, enforce payload limits, validate and length-cap every
  field, apply per-IP rate limits and reject cross-origin browser requests.
- The demo and contact routes escape all HTML, strip header newlines, use a honeypot and
  send over TLS with certificate verification. File and URL access is disabled in Nodemailer.
- The chatbot treats model output as untrusted: only `http(s)`, `mailto:`, `tel:` and
  internal paths can become links, so a prompt-injected reply cannot emit a
  `javascript:` URL.
- `/api/indexnow` fails closed until `INDEXNOW_SECRET` is configured:
  `curl -H "Authorization: Bearer $INDEXNOW_SECRET" https://medhavya.com/api/indexnow`.
- Production responses set HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, COOP and a partial CSP that hardens framing,
  forms and plugin embedding. API responses are `no-store` and `noindex`.
- Report security issues to `shivajitiwari@medhavya.com`; see
  `/.well-known/security.txt`.

The in-memory rate limiters are per server instance. For high-traffic deployments, add
Vercel WAF or a shared Redis-backed limiter in front of the API routes.

## Deployment

The project is linked to Vercel. Add the environment variables above to the project for
Production, Preview and Development, then deploy:

```bash
vercel --prod
```

Hostinger SMTP requires the mailbox password in `SMTP_PASS`. If the password contains
`#`, spaces or other special characters, wrap it in quotes in `.env.local`
(`SMTP_PASS="..."`) so the env parser does not treat the rest of the line as a comment.
Never commit `.env.local`.
