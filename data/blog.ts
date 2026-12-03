export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  publishedAt: string
  readTime: number
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'evaluate-a-rag-assistant-before-launch',
    title: 'How to Evaluate a RAG Assistant Before Launch',
    excerpt: 'Build a small evaluation set to check retrieval, citations, refusals and human handoff before opening an AI assistant to customers.',
    category: 'AI Automation',
    tags: ['RAG', 'AI Evaluation', 'Knowledge Bases', 'Customer Operations'],
    publishedAt: '2026-12-03',
    readTime: 4,
    author: 'Medhavya',
    content: `
## Define Which Questions the Assistant Can Answer

Start with a specific workflow such as helping prospective customers find the right product or support policy. Give each source an owner and a review date. Record which audiences may see it. Keep private ticket text, account records and internal notes outside a public knowledge base.

## Make a Small Evaluation Set

Use real question patterns with synthetic examples. For each case, write down the expected answer or refusal, the source that supports it and what the visitor should do next. Include questions with missing details, outdated documents, unfamiliar phrasing and similar product names.

- Answerable: “Where can I see the inventory product's current availability?” Expect a link to the product page.
- Ambiguous: “Can it sync automatically?” Expect a clarifying question or a handoff when the product or system is unclear.
- Unsupported: “Can you guarantee delivery next Friday?” Expect a handoff to the team for a scoped answer.

## Measure Retrieval and Answer Quality Separately

First check whether the correct source appears in the retrieved results. If it is missing, review how the document is titled, divided and indexed. Then check whether each material claim follows from the cited passage. A correct link beside an unsupported answer still fails the test.

Run the same questions after any source or configuration change. Track correct-source retrieval, supported answers, unsupported questions correctly declined, and response time. Set thresholds that reflect the consequences of a wrong answer in your workflow.

## Test the Handoff and Failure Path

Check whether the assistant still gives the visitor a clear next action when retrieval finds nothing or a model times out. A contact or support link should work without sharing the conversation. Where a workflow needs an account detail or attachment, collect it through the appropriate form with its own privacy notice.

Review these cases with the team that owns the workflow before expanding coverage. Explore our [website assistant service](/ai-automation/website-assistant) or [discuss an evaluation plan](/contact?service=ai-automation).
    `.trim(),
  },
  {
    slug: 'benefits-of-custom-erp-software',
    title: 'Top 5 Benefits of Custom ERP Software for Small Businesses in India',
    excerpt:
      'Why growing businesses move from disconnected spreadsheets to a custom ERP — and what to evaluate before committing.',
    category: 'ERP',
    tags: ['ERP', 'Small Business', 'India', 'Software Development', 'Automation'],
    publishedAt: '2026-06-10',
    readTime: 6,
    author: 'MEDHAVYA DIGITAL SOLUTIONS LLP',
    content: `
## Why Off-the-Shelf ERP Does Not Always Fit

Many small and medium businesses in India start with generic software such as Tally, Zoho or SAP, then discover that parts of their workflow do not fit the available modules. You may end up paying for features you do not use while still relying on spreadsheets for the work that matters most.

A custom ERP is not automatically the right answer. It makes sense when your process is genuinely different, when the cost of manual reconciliation is high, or when several teams need one shared record of the truth.

## Benefit 1: Built Around Your Actual Workflow

A custom ERP is designed around how your business operates — not how a vendor thinks you should operate. A textile wholesaler tracking lot numbers, a manufacturer managing production stages and a distributor with tiered pricing all need different fields, approvals and exceptions.

The result is fewer workarounds, clearer data entry rules and software your team is more likely to use consistently.

## Benefit 2: A Shared View of Inventory

When stock lives in separate spreadsheets and WhatsApp threads, people make decisions from different numbers. An ERP can bring products, locations, purchases, sales and adjustments into one ledger, with a clear history of who changed what.

The practical benefit is not "perfect" inventory. It is a consistent process for recording movements, reviewing low stock and investigating discrepancies without calling three people.

## Benefit 3: Integrated Reporting

Instead of exporting data into spreadsheets for every monthly review, an ERP can prepare reports from the same operational records: stock movement, purchases, sales, receivables and role-based dashboards.

GST reports, accounting exports and statutory filings should be scoped carefully. A custom system can prepare data for your accountant or integrate with existing accounting software, but the exact treatment needs to be agreed and tested rather than assumed.

## Benefit 4: Roles, Approvals and Auditability

Growing teams need more than a shared login. Custom ERP systems can define who sees inventory, who can approve a purchase, who can change a price and which actions are logged.

That visibility matters when a customer disputes an order, when a purchase needs approval, or when a team member leaves. Access should be role-based, reviewable and documented.

## Benefit 5: Change Control as the Business Changes

Off-the-shelf software follows the vendor's roadmap. Custom software follows an agreed scope, with changes reviewed through a written process.

That does not mean custom software is free to change or maintenance-free. It means you can prioritise the workflows that matter to your business, while keeping hosting, support and future changes visible as separate costs.

## How Medhavya Approaches Custom ERP

We start by mapping the workflow, the people involved and the exceptions that cause rework. If a simpler product fits — for example, StockFlow for inventory-led teams — we will say so. If the requirement needs custom modules, we scope the first useful phase before proposing a larger build.

Our stack depends on the requirement, but commonly includes Next.js, TypeScript, PostgreSQL and Node.js. Integrations with accounting, WhatsApp or existing systems are scoped around the APIs and access you can provide.

Timelines depend on scope, integrations and approvals. We confirm them in writing after discovery rather than promising a delivery date before understanding the work.

[Book a free consultation](/book-demo) to discuss whether a product, a custom ERP module or a smaller process change is the sensible starting point.
    `.trim(),
  },
  {
    slug: 'ai-automation-business-workflows',
    title: 'How AI Automation Can Reduce Repetitive Business Work',
    excerpt:
      'A practical look at where AI fits in business workflows, where it does not, and how to start with one measurable process.',
    category: 'AI',
    tags: ['AI Automation', 'Business Efficiency', 'Workflow Automation', 'Document Processing'],
    publishedAt: '2026-06-05',
    readTime: 7,
    author: 'MEDHAVYA DIGITAL SOLUTIONS LLP',
    content: `
## The Hidden Cost of Manual Work

Every business has tasks that someone repeats because the handoff is manual: copying invoice fields, triaging enquiries, chasing follow-ups, compiling reports. These tasks rarely appear as a line item, which makes them easy to overlook.

AI can help with some of this work, but not all of it. The useful question is not "where can we add AI?" It is "which repetitive process has a clear input, a predictable output and a person who can review exceptions?"

## Five Workflows Worth Reviewing

### 1. Invoice and Document Processing

Accounts teams often read supplier invoices or purchase orders and retype key fields into an accounting system. A document workflow can extract agreed fields, flag low-confidence values and present them for review before posting.

The scope depends on document consistency and scan quality. Any implementation should be tested on representative samples, including unusual layouts.

### 2. Support and Enquiry Triage

Incoming email, website forms and WhatsApp messages can be classified by topic, urgency or team. Common questions can receive an approved answer, while complex or commercial requests are routed to a person with the conversation context attached.

The assistant should work from approved business information and have a clear escalation path. It should not invent prices, policies or commitments.

### 3. Lead Qualification

A website or WhatsApp assistant can collect the details a sales team needs: business type, requirement, location, timeline and preferred contact method. It can acknowledge the enquiry immediately and create a consistent record for follow-up.

Qualification is not the same as a sales decision. Your team still owns pricing, negotiation and commercial commitments.

### 4. Reporting

Recurring reports can be assembled from defined data sources and delivered on a schedule. The value comes from a stable data model and a clear definition of each metric, not from adding AI to an unreliable spreadsheet.

Start with one report that someone assembles manually today, then document the source and calculation before automating it.

### 5. Content Operations

AI can help draft repetitive content, summarise source material or turn approved information into first drafts. A person should still review facts, tone and claims before publication.

This is a useful productivity aid, not a reason to publish unchecked output.

## The Guardrails That Matter

- **Approved knowledge:** Ground answers in material your business has approved.
- **Human review:** Keep a review step for low-confidence extraction, financial data and sensitive requests.
- **Clear escalation:** Define when the assistant must hand over to a person.
- **Access control:** Use the minimum permissions required for the workflow.
- **Testing:** Try realistic exceptions, not only the happy path.
- **Measurement:** Record a baseline before launch so improvement can be assessed honestly.

## A Sensible Technology Approach

The right stack depends on the process and the systems you already use. A typical implementation might combine an approved model provider, retrieval over your business content, workflow orchestration and a small review dashboard.

Where integrations are possible, they depend on the APIs and access available from the tools you use. We do not assume every system can be connected in the same way.

## How to Start

1. Map the current process, including who does the work and where exceptions go.
2. Pick one repetitive workflow with a clear owner and a measurable baseline.
3. Test a narrow implementation with realistic examples.
4. Review the results with the team before expanding scope.

[Book a free consultation](/book-demo) to review a workflow, or explore our [AI automation services](/ai-automation) for the four areas we implement most often.
    `.trim(),
  },
  {
    slug: 'nextjs-for-business-websites',
    title: 'Why Next.js Is a Strong Choice for Your Business Website in 2026',
    excerpt:
      'A plain-language look at server rendering, image handling and deployment — and when a simpler website is the better choice.',
    category: 'Web Development',
    tags: ['Next.js', 'Web Development', 'SEO', 'Performance', 'React'],
    publishedAt: '2026-05-28',
    readTime: 5,
    author: 'MEDHAVYA DIGITAL SOLUTIONS LLP',
    content: `
## Start With the Business Requirement

Next.js is a capable framework, but no framework is the right choice for every project. A simple brochure site with a small budget may be better served by an existing CMS or a well-maintained template. A business application with custom workflows, authentication and integrations usually needs a more deliberate build.

The useful question is: what does the website need to do, who will maintain it, and how often will it change?

## What Next.js Does Well

### Server Rendering and Static Generation

Next.js can deliver rendered HTML to the browser instead of requiring search engines and visitors to wait for a client-side application to assemble the page. That is useful for content-heavy marketing pages, product pages and pages that need to load predictably.

Rendered HTML helps search engines access content. It does not guarantee rankings, traffic or conversions — those depend on the content, competition and overall experience.

### The App Router and Server Components

The App Router lets a project separate server-rendered content from interactive client components. In practice, that can reduce the amount of JavaScript shipped for pages that are mostly text and layout, while keeping forms, menus and dashboards interactive.

The benefit depends on how the application is structured. A poor implementation can still be slow.

### Image Handling

Next.js includes image optimisation utilities that can resize, lazy-load and serve modern formats. That helps teams avoid shipping oversized images, one of the most common causes of slow pages.

Images still need sensible art direction, compression and alt text. The framework does not replace those decisions.

### Deployment Options

Next.js applications can be deployed to Vercel, a Node.js host, a container platform or another supported environment. A CDN can bring static assets closer to visitors, while server-side routes run where the application is hosted.

The right deployment depends on data residency, integrations, budget and who will operate the system.

## When Next.js May Not Be the Right Choice

- You need a very small website and have no plans for custom functionality.
- Your team already works comfortably in a CMS that meets the requirement.
- The project needs a platform-specific feature that would be easier to support elsewhere.
- The budget does not cover a custom build and its ongoing maintenance.

Being honest about these cases saves everyone time.

## A Practical Delivery Process

1. **Discovery** — understand the audience, content and conversion points.
2. **Information architecture** — define the pages, navigation and data requirements.
3. **Design** — create a system that works on mobile and desktop, not just a desktop mockup.
4. **Build** — implement the pages, forms and integrations with accessible components.
5. **Test** — check responsive behaviour, validation, keyboard access and real content.
6. **Deploy and hand over** — document the environment, content ownership and support scope.

Project timelines depend on scope, content readiness, approvals and integrations. We confirm them in writing after discovery.

[Book a free consultation](/book-demo) to discuss whether Next.js, an existing platform or a smaller website is the right fit for your business.
    `.trim(),
  },
  {
    slug: 'saas-development-guide',
    title: 'How to Build a SaaS Product: From Idea to Early Customers',
    excerpt:
      'A practical roadmap for validating a SaaS idea, scoping an MVP and reaching the first paying customers without building features nobody needs.',
    category: 'SaaS',
    tags: ['SaaS', 'Product Development', 'Startup', 'MVP', 'Software Development'],
    publishedAt: '2026-05-20',
    readTime: 8,
    author: 'MEDHAVYA DIGITAL SOLUTIONS LLP',
    content: `
## The SaaS Trap Most Founders Fall Into

A common failure mode is spending months building features before confirming that anyone will pay for the core problem. The code may be fine; the product is simply aimed at an unproven need.

The alternative is a tighter loop: talk to the people who have the problem, build the smallest useful version, and learn from real usage.

## Phase 1: Validation

Before writing production code, answer these questions:

- Who is the exact customer, and what role do they perform?
- What is the specific problem, and what happens today when it is not solved?
- Who would pay for a solution, and how would they justify the spend?
- Which existing tools or manual workarounds would the product replace?

Useful validation activities include customer interviews, a concierge version of the service and a simple landing page that explains the offer. The goal is evidence, not a large advertising budget.

## Phase 2: Scope the MVP

An MVP is not a half-built product. It is a complete, narrow product that solves the core problem for an early customer.

A sensible MVP often includes:

- A secure sign-up and sign-in flow
- The one core workflow that delivers the value
- A clear dashboard or record view
- Notifications for the events users care about
- Billing only if you are charging from day one
- Basic administrative controls

It usually does not need advanced analytics, a mobile app, a large integration catalogue or every role and permission at launch.

## Phase 3: Choose a Maintainable Foundation

The stack should fit the team that will operate it. A common choice for a business SaaS product is:

- Next.js and TypeScript for the application
- PostgreSQL for structured business data
- A managed authentication provider or a well-tested auth library
- Stripe or Razorpay where online payments are genuinely required
- An email provider for transactional messages
- Error monitoring and backups from the start

The exact stack matters less than clear data ownership, access control, backups and a deployment process someone can maintain.

## Phase 4: Launch and Learn

Launch is a learning stage, not the finish line. Useful channels can include:

- Existing contacts and referrals
- Niche communities where the customer already spends time
- Product Hunt or similar launch platforms, if they fit the audience
- Content that answers the problem the product solves
- Direct outreach to a small, targeted list

Track activation, not just sign-ups. Which step do new users reach? Where do they stop? What support questions repeat?

## Phase 5: First Paying Customers

Your first customers often come from people who already know the problem. Ask for feedback, watch how they use the product and fix the friction that blocks the core workflow.

Retention work matters early:

- A clear onboarding path
- A short, regular product update
- Responsive support during the first weeks
- A feedback loop that reaches the people making product decisions
- Pricing that reflects the value delivered and can be changed without surprising customers

## What About Cost and Timeline?

SaaS development costs depend on the number of workflows, integrations, compliance requirements and the level of design. A useful proposal separates discovery, the first release, ongoing support and third-party charges.

At Medhavya, we scope the first release before quoting a larger roadmap. We confirm dates in writing after discovery and avoid promising a launch date before the requirements are understood.

If you are evaluating an inventory product rather than building from scratch, [StockFlow](/products/stockflow) is our early-access inventory management product. For a custom SaaS build, [book a free consultation](/book-demo).
    `.trim(),
  },
  {
    slug: 'whatsapp-crm-integration',
    title: 'WhatsApp CRM Integration: A Practical Guide for Growing Businesses',
    excerpt:
      'How the official WhatsApp Business API can fit into a CRM workflow — requirements, handover rules and what to prepare before connecting.',
    category: 'CRM',
    tags: ['WhatsApp', 'CRM', 'Automation', 'Customer Communication', 'India'],
    publishedAt: '2026-05-12',
    readTime: 5,
    author: 'MEDHAVYA DIGITAL SOLUTIONS LLP',
    content: `
## Why WhatsApp Deserves a Process

For many Indian businesses, WhatsApp is where enquiries, order confirmations and document sharing actually happen. When those conversations live on individual phones, the business loses visibility and continuity.

A CRM integration does not replace WhatsApp. It gives the team a shared record, a defined handover process and a way to follow up without relying on one person's memory.

## The Problem With Unmanaged WhatsApp

- Conversations sit on personal phones instead of a business record.
- Management cannot see what was promised to a customer.
- Follow-ups depend on someone remembering to send them.
- Handovers between team members lose context.
- There is no reliable view of response time or enquiry status.

## What an Integration Can Do

**For the sales team:**

- View conversations in a shared interface
- Use approved replies for common questions
- Assign conversations to the right person
- Create follow-up tasks with context
- Keep enquiry and order status visible

**For management:**

- Review response patterns and open conversations
- See which enquiries are waiting on the team
- Keep a history of customer interactions
- Access role-based reporting rather than asking for screenshots

**For customers:**

- Receive a prompt acknowledgement
- Get consistent answers to routine questions
- Reach a person when the request needs judgement

## How the Official Integration Works

1. **WhatsApp Business API** — Meta's official API for programmatic messaging, subject to business verification and policy requirements.
2. **Webhook** — Incoming messages are delivered to your application.
3. **CRM record** — Messages are stored and linked to a customer or enquiry.
4. **Team interface** — Your team reads and responds from a browser-based dashboard.
5. **Automation layer** — Approved rules handle acknowledgement, routing, reminders and notifications.

The integration should be built around opt-in and consent. Outbound templates, message categories and fees are governed by Meta and may change, so they need to be reviewed as part of the implementation.

## What to Prepare

- A registered business and the documents Meta requires for verification
- A phone number that is not already tied to an existing WhatsApp account in a way that conflicts
- Clarity on who owns each conversation and when it escalates
- Approved answers for common questions
- A consent and data-retention approach
- A named person on your team who can review the workflow before launch

## Where Automation Should Stop

AI can acknowledge an enquiry, collect structured details and answer from approved content. It should not invent prices, promise delivery dates, approve credit or make a commercial commitment.

Define escalation rules for complaints, pricing requests and anything sensitive. A person should be able to see the conversation context before taking over.

## Implementation Approach

We start with the enquiry-to-handover workflow, not a long list of features. Discovery covers the current process, the systems you use and who will own the inbox. The implementation is tested with realistic conversations before launch.

Timelines depend on Meta verification, template approval, integrations and scope. We confirm them in writing once those dependencies are clear.

[Book a free consultation](/book-demo) to review your WhatsApp workflow, or explore [WhatsApp Business Automation](/ai-automation/whatsapp-automation) for the service scope and starting prices.
    `.trim(),
  },
]
