export interface ServicePage {
  slug: string
  title: string
  headline: string
  subheadline: string
  description: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  benefits: { title: string; desc: string }[]
  process: { step: string; title: string; desc: string }[]
  technologies: string[]
  faqs: { q: string; a: string }[]
  stats: { value: string; label: string }[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    headline: 'Websites and Web Applications Built With Care',
    subheadline:
      'Custom sites on modern foundations — responsive, accessible and set up for search from the start.',
    description:
      'We build custom websites and web applications with a written scope, responsive design and technical SEO foundations. We do not promise a load time or ranking before the design, content and hosting are known.',
    metaTitle: 'Web Development Services India | Custom Websites & Web Apps',
    metaDescription:
      'Custom website and web application development with Next.js, React and Node.js. Responsive builds, enquiry forms, technical SEO foundations and a documented handover.',
    keywords: [
      'web development India',
      'custom website development',
      'website development company India',
      'professional web development',
      'Next.js web development',
    ],
    stats: [
      { value: 'Custom', label: 'Design & build' },
      { value: 'Responsive', label: 'Mobile-first' },
      { value: 'SEO-ready', label: 'Technical setup' },
      { value: 'Written', label: 'Scope before work' },
    ],
    benefits: [
      {
        title: 'Custom Design, Not a Default Template',
        desc: 'We design around your brand, content and audience. Where an existing theme genuinely fits the budget and requirement, we will say so instead of forcing a rebuild.',
      },
      {
        title: 'Performance-Minded Build',
        desc: 'Next.js, image optimisation, CDN deployment and a Core Web Vitals review. Targets are agreed after the design and content are known, not promised before the work starts.',
      },
      {
        title: 'SEO Foundations',
        desc: 'Semantic structure, per-page metadata, schema where appropriate, sitemap and robots controls. These help search engines understand the site; rankings are not guaranteed.',
      },
      {
        title: 'Mobile-First & Responsive',
        desc: 'Layouts and forms are tested on real mobile and desktop sizes, with keyboard access and readable contrast as part of the build.',
      },
      {
        title: 'CMS Integration',
        desc: 'A headless CMS such as Sanity or Contentful can be added where your team needs to edit content without touching code. The CMS choice is scoped with the site.',
      },
      {
        title: 'Support Aligned to the Package',
        desc: 'Post-launch support follows the agreed package: 30 days for Starter, 90 days for Growth, or a custom Enterprise scope. Ongoing maintenance is separate.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Strategy',
        desc: 'We understand your business goals, audience and content. We define the page structure, conversion points and what the site must do after launch.',
      },
      {
        step: '02',
        title: 'Design (Figma)',
        desc: 'Custom UI design for desktop and mobile. You review and approve the direction before development begins.',
      },
      {
        step: '03',
        title: 'Development',
        desc: 'Next.js, TypeScript and Tailwind CSS. Maintainable components, accessible interactions and testing appropriate to the scope.',
      },
      {
        step: '04',
        title: 'SEO & Performance',
        desc: 'Metadata, structured data where appropriate, image optimisation, Core Web Vitals review and a crawlable sitemap.',
      },
      {
        step: '05',
        title: 'Launch & Handover',
        desc: 'Domain setup, SSL, deployment and written handover notes covering environments, content ownership and the agreed support process.',
      },
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'Vercel',
      'Framer Motion',
      'Sanity CMS',
    ],
    faqs: [
      {
        q: 'How long does a website take to build?',
        a: 'Timelines depend on the number of pages, content readiness, design approvals and integrations. We confirm a schedule in writing after discovery rather than quoting a fixed number of weeks before understanding the work.',
      },
      {
        q: 'Do you build WordPress websites?',
        a: 'We primarily build on Next.js. If WordPress already fits your content workflow, we can discuss a headless setup or recommend keeping it where that is the more sensible choice. We do not claim one platform is universally better.',
      },
      {
        q: 'Will I be able to edit the website myself?',
        a: 'Where a CMS is included in scope, yes. We set up the content model and show your team how to edit text, images and posts without touching code. The CMS licence or hosting may carry a separate cost.',
      },
      {
        q: 'What is included in the price?',
        a: 'The proposal lists design, development, technical SEO setup, responsive build, deployment and the agreed support period. Domain registration, hosting, third-party licences and ongoing maintenance are separate unless explicitly included.',
      },
    ],
  },
  {
    slug: 'nextjs-development',
    title: 'Next.js Development',
    headline: 'Next.js Development for Business Websites and Applications',
    subheadline:
      'App Router, TypeScript and a deployment approach that fits your team and data requirements.',
    description:
      'We build with Next.js App Router, TypeScript and Tailwind CSS. The architecture is chosen around the content, data and integrations the project actually needs, not a fixed template.',
    metaTitle: 'Next.js Development Company India | App Router, Full-Stack',
    metaDescription:
      'Next.js development with App Router, Server Components, TypeScript and a deployment approach that fits your project. Custom business sites and applications.',
    keywords: [
      'Next.js development India',
      'Next.js developer India',
      'Next.js App Router',
      'React development company',
      'full-stack Next.js',
    ],
    stats: [
      { value: 'App Router', label: 'Architecture' },
      { value: 'TypeScript', label: 'End to end' },
      { value: 'CDN', label: 'Deployment' },
      { value: 'Responsive', label: 'Device support' },
    ],
    benefits: [
      {
        title: 'App Router & Server Components',
        desc: 'Server-rendered content with interactive components kept separate. This can reduce the JavaScript shipped for mostly static pages, depending on how the application is structured.',
      },
      {
        title: 'TypeScript Throughout',
        desc: 'Typed data flows and components reduce avoidable errors and make the codebase easier to maintain and hand over.',
      },
      {
        title: 'Deployment That Fits',
        desc: 'Vercel, a Node.js host or a container platform. CDN and edge features are used where appropriate; data residency and integrations may require server routes in a specific region.',
      },
      {
        title: 'API Routes and Server Logic',
        desc: 'Server-side routes can handle form submissions, integrations and data access without exposing secrets to the browser.',
      },
      {
        title: 'Database Integration',
        desc: 'PostgreSQL, MongoDB or another store can be integrated with the ORM or query layer that suits the project. The data model is designed before UI work begins.',
      },
      {
        title: 'Auth and Payments Where Required',
        desc: 'Authentication and payment integrations can be scoped and tested where the product needs them. This website itself has no online checkout or subscription billing.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Architecture Design',
        desc: 'We define the data model, route structure and component boundaries before writing production code, reducing expensive refactors later.',
      },
      {
        step: '02',
        title: 'Project Setup',
        desc: 'Next.js, TypeScript, linting, Tailwind CSS and the chosen data layer are configured with a repeatable deployment process.',
      },
      {
        step: '03',
        title: 'Feature Development',
        desc: 'Iterative development with regular demos. You see working features and can give feedback before the next phase.',
      },
      {
        step: '04',
        title: 'Testing & Optimisation',
        desc: 'Type checks, responsive checks, Lighthouse review, bundle inspection and database query review as appropriate to the scope.',
      },
      {
        step: '05',
        title: 'Deployment & Monitoring',
        desc: 'Deployment with environment configuration, error monitoring and the handover notes your team needs to operate the system.',
      },
    ],
    technologies: [
      'Next.js',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'NextAuth.js',
      'Stripe',
      'Vercel',
      'Zod',
    ],
    faqs: [
      {
        q: 'Why Next.js over plain React?',
        a: 'Next.js adds server rendering, file-based routing, image optimisation and API routes. For a public content site those can help with search and first load. For a logged-in dashboard that does not need SEO, a plain React SPA can be a reasonable choice.',
      },
      {
        q: 'Can you take over an existing Next.js project?',
        a: 'Yes, after an audit. We will give you an honest assessment of the code quality and technical debt before committing to a scope.',
      },
      {
        q: 'Do you use the App Router or Pages Router?',
        a: 'We default to the App Router for new projects. An existing project may stay on the Pages Router if a migration is not justified by the requirement.',
      },
      {
        q: 'How do you handle deployments?',
        a: 'Where Vercel is used, preview deployments can be set up for changes and production deployments for approved releases. Other hosts use an equivalent review and release process.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    headline: 'Practical AI Automation for Repetitive Business Work',
    subheadline:
      'Workflows that use approved business information, keep a human review step and fit the tools you already use.',
    description:
      'We implement practical AI automation around a defined workflow. Common starting points include document processing, enquiry triage, lead follow-up and reporting. Each implementation is tested on realistic examples before launch.',
    metaTitle: 'AI Automation Services India | Business Workflow Automation',
    metaDescription:
      'Practical AI automation for document processing, customer support, lead qualification and reporting. Approved knowledge, human review and tested launches.',
    keywords: [
      'AI automation India',
      'AI integration company India',
      'business process automation India',
      'document processing automation',
      'WhatsApp automation',
    ],
    stats: [
      { value: 'Human review', label: 'Exception handling' },
      { value: 'Approved', label: 'Knowledge sources' },
      { value: 'Scoped', label: 'Before work starts' },
      { value: 'Tested', label: 'With real scenarios' },
    ],
    benefits: [
      {
        title: 'A Custom Implementation',
        desc: 'Built around the workflow rather than a generic subscription. The proposal states scope, ownership, support and any third-party costs.',
      },
      {
        title: 'Document Processing',
        desc: 'AI can extract agreed fields from invoices, purchase orders, contracts and forms, then prepare them for review. Accuracy depends on document consistency and scan quality, so sample documents are tested first.',
      },
      {
        title: 'Customer Support Automation',
        desc: 'Classify incoming messages, answer approved questions and escalate complex requests with context. A person still handles commercial decisions and unusual cases.',
      },
      {
        title: 'Lead Qualification',
        desc: 'Collect the details your team needs and route enquiries using rules you approve. Qualification supports the sales conversation; it does not replace it.',
      },
      {
        title: 'Report Generation',
        desc: 'Reports can be assembled from defined sources where API access allows. The data definitions and calculations are agreed before automation begins.',
      },
      {
        title: 'WhatsApp and Email Integration',
        desc: 'Responses can be delivered through official APIs and approved templates where available. Meta approval, message fees and provider charges apply.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Workflow Audit',
        desc: 'We map the current process, who performs it and where exceptions are handled, then identify one practical automation to test first.',
      },
      {
        step: '02',
        title: 'Narrow Prototype',
        desc: 'We build a working version of one automation on representative data before expanding scope. You see the limitations as well as the benefits.',
      },
      {
        step: '03',
        title: 'Integration Development',
        desc: 'We connect to your existing tools where an API or agreed data exchange exists. Access and feasibility are confirmed during discovery.',
      },
      {
        step: '04',
        title: 'Testing & Tuning',
        desc: 'We test realistic exceptions with human review. Accuracy expectations are agreed for the specific documents or messages in scope.',
      },
      {
        step: '05',
        title: 'Deployment & Training',
        desc: 'Launch with team training and an agreed support period. Ongoing monitoring and new workflows are scoped separately unless included.',
      },
    ],
    technologies: [
      'OpenAI GPT-4o',
      'LangGraph',
      'LangChain',
      'AWS Bedrock',
      'RAG',
      'MCP',
      'Python',
      'FastAPI',
      'Next.js',
      'PostgreSQL',
      'WhatsApp Business API',
    ],
    faqs: [
      {
        q: 'How accurate is AI document processing?',
        a: 'Accuracy depends on document consistency, scan quality and the fields being extracted. We test representative samples before committing and include a human review step for low-confidence or unusual documents.',
      },
      {
        q: 'Will AI replace our employees?',
        a: 'The aim is to remove repetitive work so your team can focus on judgement, exceptions and customer conversations. It is an efficiency tool, not a replacement for ownership of the process.',
      },
      {
        q: 'How do you handle sensitive business data?',
        a: 'Private deployment can be discussed where required. We do not use client data to train public models; provider terms, retention and access controls are reviewed during scoping.',
      },
      {
        q: "What's the minimum engagement?",
        a: 'We start with one practical automation and a written scope. Once it has been tested with your team, we can expand to additional workflows.',
      },
    ],
  },
  {
    slug: 'erp-systems',
    title: 'ERP Systems',
    headline: 'Custom ERP Software Built Around Your Operations',
    subheadline:
      'Inventory, purchasing, sales, billing and reporting shaped around your roles, approvals and exceptions.',
    description:
      'We build custom ERP systems for manufacturers, wholesalers and growing businesses. We start with the primary workflow and the people who use it, then scope modules in phases.',
    metaTitle: 'Custom ERP Development India | Manufacturing, Distribution ERP',
    metaDescription:
      'Custom ERP software development for manufacturers, distributors and growing businesses. Inventory, purchasing, sales, role-based access and reporting scoped around your workflow.',
    keywords: [
      'ERP software development India',
      'custom ERP system India',
      'manufacturing ERP India',
      'inventory management software India',
      'ERP development company',
    ],
    stats: [
      { value: 'Primary flows', label: 'Mapped first' },
      { value: 'Role-based', label: 'Access control' },
      { value: 'Phased', label: 'Module delivery' },
      { value: 'Handover', label: 'Documentation' },
    ],
    benefits: [
      {
        title: 'Designed Around Your Workflow',
        desc: 'We study purchase orders, production tracking, dispatch, billing and reporting with the people who do the work, then build around the exceptions that cause rework.',
      },
      {
        title: 'A Shared Inventory View',
        desc: 'Stock levels, low-stock alerts and supplier order status can be viewed in one place, updated by the transactions your team records.',
      },
      {
        title: 'GST-Aware Invoicing',
        desc: 'GST invoice fields, HSN codes and reports can be scoped. Statutory treatment is reviewed with your accountant; accounting software may still be required depending on the requirement.',
      },
      {
        title: 'Role-Based Access',
        desc: 'Warehouse, accounts, sales and management can each see the records and actions they need. Access rules are documented and reviewed before launch.',
      },
      {
        title: 'Operational Reporting',
        desc: "Reports are generated from the system's records: stock movement, purchases, sales, receivables and other agreed views. Definitions and accounting treatment are confirmed in writing.",
      },
      {
        title: 'Ownership Stated Clearly',
        desc: 'The engagement agreement states code and data ownership. Hosting, support and future changes are separate costs unless explicitly included.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Process Mapping',
        desc: 'We map purchase, production, inventory, sales, billing and reporting with the team. Duration depends on the number of processes and locations.',
      },
      {
        step: '02',
        title: 'Database Design',
        desc: 'Careful data modelling is the foundation of a maintainable ERP. We design the schema and relationships before building the UI.',
      },
      {
        step: '03',
        title: 'Module Development',
        desc: 'We build one useful module at a time, for example inventory first, then billing, then reporting, so the team can test working functionality early.',
      },
      {
        step: '04',
        title: 'Parallel Testing',
        desc: 'Where practical, the new system runs alongside the existing process for an agreed period, with sample reconciliation before cutover.',
      },
      {
        step: '05',
        title: 'Cutover & Training',
        desc: 'Data migration, staff training and an agreed support period. Cutover is planned around your operating calendar, not a generic checklist.',
      },
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Node.js',
      'React',
      'Recharts',
      'PDF generation',
      'Excel export',
    ],
    faqs: [
      {
        q: 'How long does it take to build a custom ERP?',
        a: 'Timelines depend on the number of modules, integrations, data quality and how quickly decisions are made. We confirm a schedule in writing after discovery rather than quoting weeks before understanding the work.',
      },
      {
        q: 'Can you migrate data from our existing Tally/Excel system?',
        a: 'Data migration can be scoped as part of the project. We import sample data and validate accuracy before cutover, then agree how exceptions and historical records are handled.',
      },
      {
        q: 'Can the ERP work on mobile?',
        a: 'The system is web-based and responsive, so it can be used on a phone or tablet browser. A native companion app is a separate scope if it is needed.',
      },
      {
        q: 'What happens if we need a new module later?',
        a: 'We build with extension in mind, but new modules are quoted separately. The agreement covers how changes and future work are requested and approved.',
      },
    ],
  },
  {
    slug: 'crm-solutions',
    title: 'CRM Solutions',
    headline: 'Custom CRM Built Around Your Sales Process',
    subheadline:
      'Lead tracking, follow-up rules and WhatsApp workflows shaped around your team, with human control over commercial decisions.',
    description:
      'We build custom CRM systems that record leads, support follow-up and give management a clear pipeline view. WhatsApp and accounting integrations are scoped around available APIs and approvals.',
    metaTitle: 'Custom CRM Development India | WhatsApp CRM, Sales Automation',
    metaDescription:
      'Custom CRM software for Indian businesses. Lead tracking, follow-up rules, WhatsApp Business API integration and pipeline visibility, scoped around your sales process.',
    keywords: [
      'CRM development India',
      'custom CRM software India',
      'WhatsApp CRM India',
      'sales automation software India',
      'lead management software India',
    ],
    stats: [
      { value: 'Pipeline', label: 'Stage visibility' },
      { value: 'Approved', label: 'AI replies' },
      { value: 'Human', label: 'Commercial control' },
      { value: 'Configurable', label: 'Follow-up rules' },
    ],
    benefits: [
      {
        title: 'Pipeline Visibility',
        desc: 'See leads from first contact to closed deal, with the stage, owner and next action recorded in one place.',
      },
      {
        title: 'WhatsApp Integration',
        desc: 'Where the official API and Meta approval allow, conversations can be managed in a shared dashboard. Templates, opt-in and message fees apply.',
      },
      {
        title: 'Follow-Up Rules',
        desc: 'Reminders, tasks and status updates can be configured around your stages. Outbound messages still follow consent and platform rules.',
      },
      {
        title: 'Sales Reporting',
        desc: 'Conversion by source, deal values and team activity can be reported from the data your team records, with definitions agreed up front.',
      },
      {
        title: 'Quotes and Invoices',
        desc: 'Quotes can be generated from the CRM and converted to invoices where an ERP or accounting integration is in scope.',
      },
      {
        title: 'Mobile Access',
        desc: 'The CRM can be used from a phone or tablet browser. A native mobile app is a separate scope if required.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Sales Process Mapping',
        desc: 'We understand your lead sources, sales stages, typical deal cycle and handoff points before building anything.',
      },
      {
        step: '02',
        title: 'Pipeline Design',
        desc: 'We design the stages, fields and automation rules that match your sales process, not a generic funnel.',
      },
      {
        step: '03',
        title: 'WhatsApp Integration',
        desc: 'Where required, we set up the WhatsApp Business API workflow and connect it to the CRM, subject to Meta approval and template review.',
      },
      {
        step: '04',
        title: 'Automation Rules',
        desc: 'Follow-up reminders, routing rules and notification triggers are configured and tested with your team.',
      },
      {
        step: '05',
        title: 'Training & Adoption',
        desc: 'Staff training and an agreed support period. Usage and reporting are reviewed with the team after launch.',
      },
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'WhatsApp Business API',
      'Twilio',
      'Node.js',
      'Recharts',
      'PDF/Excel export',
    ],
    faqs: [
      {
        q: 'Can we use the CRM with WhatsApp?',
        a: 'Yes, through the official WhatsApp Business API where your business is eligible and Meta approval is granted. Conversations can be managed in the CRM instead of individual phones. Message fees and template rules apply.',
      },
      {
        q: 'Can the CRM integrate with our existing ERP or accounting software?',
        a: 'Where an API or agreed data exchange exists, an integration can be scoped. Tally, Zoho and custom systems are common starting points; feasibility is confirmed before development.',
      },
      {
        q: 'Is the data secure?',
        a: 'Data is stored in the database configured for your project, with role-based access and the hosting arrangement agreed during scoping. Private or self-hosted deployment can be discussed if required.',
      },
      {
        q: 'How is this different from Zoho CRM?',
        a: 'Zoho is a broad off-the-shelf product. A custom CRM fits your exact process but costs more to build and maintain. We will say if Zoho is the better fit for your stage and budget.',
      },
    ],
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    headline: 'Build a SaaS Product in Sensible Stages',
    subheadline:
      'From validated problem to a maintainable first release, with clear scope and honest commercial expectations.',
    description:
      'We build web-based SaaS products: multi-tenant architecture, authentication, roles, dashboards and billing where required. The first release is scoped around one core workflow.',
    metaTitle: 'SaaS Development Company India | MVP to Scale',
    metaDescription:
      'SaaS product development with multi-tenant architecture, authentication, roles, dashboards and billing where required. Scoped from the first release.',
    keywords: [
      'SaaS development company India',
      'SaaS MVP development',
      'software as a service development India',
      'build SaaS product India',
      'SaaS startup development',
    ],
    stats: [
      { value: 'Multi-tenant', label: 'Architecture' },
      { value: 'Milestone', label: 'Delivery plan' },
      { value: 'Role-based', label: 'Access' },
      { value: 'Handover', label: 'Support options' },
    ],
    benefits: [
      {
        title: 'Multi-Tenant Architecture',
        desc: 'Data isolation between customer accounts, designed before the first feature is built rather than added after launch.',
      },
      {
        title: 'Billing Where Required',
        desc: 'Stripe or Razorpay can be integrated and tested where your product charges online. This website itself has no online checkout or subscription billing.',
      },
      {
        title: 'Authentication & User Management',
        desc: 'Signup, login, password reset, email verification, team management and role-based permissions as required by the product.',
      },
      {
        title: 'Product Analytics',
        desc: 'Dashboards for the metrics that matter to your business, defined with you and built from the data the product records.',
      },
      {
        title: 'Admin Panel',
        desc: 'Manage customer accounts, subscriptions and usage from a secure admin area without direct database access.',
      },
      {
        title: 'Infrastructure That Fits',
        desc: 'Deployment and database choices are based on budget, data requirements and who will maintain the system, not a fixed stack for every project.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Validation & Scoping',
        desc: 'We review the problem, the intended customer and the smallest useful release. The scope is written down before development starts.',
      },
      {
        step: '02',
        title: 'Architecture Design',
        desc: 'Tenancy model, database schema, API design and authentication flow are designed before coding begins.',
      },
      {
        step: '03',
        title: 'Core Feature Development',
        desc: 'The core value proposition is built first. Auth, billing and onboarding follow in the order that gets a usable release in front of real users.',
      },
      {
        step: '04',
        title: 'Beta Testing',
        desc: 'A private beta with a small group of real users. Feedback is reviewed, bugs are fixed and onboarding is improved from observed usage.',
      },
      {
        step: '05',
        title: 'Launch & Support',
        desc: 'Production deployment, monitoring setup and an agreed support period. New features after launch are scoped separately unless included.',
      },
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'NextAuth.js / Clerk',
      'Stripe',
      'Razorpay',
      'Vercel',
      'Resend',
      'Recharts',
    ],
    faqs: [
      {
        q: 'How much does a SaaS MVP cost to build?',
        a: 'We scope the first release before quoting. Published custom development ranges start at ₹50,000–₹1,50,000 for a business application; multi-module SaaS platforms are quoted separately after discovery. Third-party and support costs are separate.',
      },
      {
        q: 'Do you help with product strategy?',
        a: 'We can help you test the problem, define the first release and prioritise features. The commercial decision remains with you, and we will say when we think a product is not ready to build.',
      },
      {
        q: 'What happens after launch?',
        a: 'The support period depends on the agreed package: 30 days for Starter, 90 days for Growth, or a custom Enterprise scope. Monitoring, ongoing maintenance and new features are separate unless included.',
      },
      {
        q: 'Can you build a mobile app too?',
        a: 'We focus on web-first SaaS, which works on mobile through responsive design. A native mobile app is a separate scope and can be considered after the web version is stable.',
      },
    ],
  },
  {
    slug: 'api-integrations',
    title: 'API Integrations',
    headline: 'Connect the Systems You Actually Use',
    subheadline:
      'Integrations scoped around documented APIs, clear data flows and error handling your team can monitor.',
    description:
      'We connect business systems where a documented API or agreed data exchange exists. Each integration is mapped, tested and documented; feasibility is confirmed before development.',
    metaTitle: 'API Integration Services India | Payment, Logistics, ERP Integrations',
    metaDescription:
      'API integration development for payment gateways, logistics, WhatsApp Business API, ERP and accounting systems. Scoped around documented APIs and clear data flows.',
    keywords: [
      'API integration India',
      'API development company India',
      'payment gateway integration India',
      'WhatsApp API integration',
      'webhook development India',
    ],
    stats: [
      { value: 'Documented', label: 'Integration map' },
      { value: 'Retry', label: 'Error handling' },
      { value: 'Scoped', label: 'Per system' },
      { value: 'Tested', label: 'Before launch' },
    ],
    benefits: [
      {
        title: 'Payment Gateway Integration',
        desc: 'Stripe, Razorpay, PayU or CCAvenue can be integrated where required. Available methods depend on the provider, your account and the currencies you accept.',
      },
      {
        title: 'Logistics & Shipping APIs',
        desc: 'Provider APIs can generate shipping labels and tracking updates where the account and API support it. The exact flow is tested before launch.',
      },
      {
        title: 'WhatsApp Business API',
        desc: 'Order updates and approved messages can be sent through the official API, subject to Meta policy, template approval, opt-in and message fees.',
      },
      {
        title: 'ERP & Accounting Integration',
        desc: 'Tally, Zoho Books, QuickBooks or a custom ERP can be connected where an API or agreed data exchange exists. Data ownership and sync direction are defined up front.',
      },
      {
        title: 'Webhook Automation',
        desc: 'Actions can be triggered across systems when an order is placed, a payment is received or a stock threshold is reached, with failure handling designed for the workflow.',
      },
      {
        title: 'REST & GraphQL APIs',
        desc: 'We build documented, versioned APIs for your systems where other tools need to integrate with you. Authentication and rate limits are part of the scope.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Integration Mapping',
        desc: 'We map the data flow: which system triggers what, what data moves where and how failures should be handled.',
      },
      {
        step: '02',
        title: 'API Authentication Setup',
        desc: 'OAuth, API keys and webhook secrets are configured with least-privilege access for the integration.',
      },
      {
        step: '03',
        title: 'Integration Development',
        desc: 'We build the integration layer, transform data formats, handle pagination and respect provider rate limits.',
      },
      {
        step: '04',
        title: 'Error Handling & Monitoring',
        desc: 'Retry logic, alerting and failure records are designed where appropriate for the integration, so the team can see when something needs attention.',
      },
      {
        step: '05',
        title: 'Testing & Documentation',
        desc: 'End-to-end testing against the provider sandbox or agreed test account, with documentation covering the data flow and failure process.',
      },
    ],
    technologies: [
      'Node.js',
      'Next.js',
      'TypeScript',
      'REST APIs',
      'GraphQL',
      'Webhooks',
      'Razorpay',
      'Stripe',
      'WhatsApp Cloud API',
      'Shiprocket',
    ],
    faqs: [
      {
        q: 'Can you integrate with any API?',
        a: 'If a documented API is available and you can provide access, we can assess it. We do not assume every system supports the same level of access or terms.',
      },
      {
        q: "What if the API we need doesn't have good documentation?",
        a: 'We can assess poorly documented or undocumented systems, but will confirm feasibility and effort before committing. Some providers restrict access or require partner approval.',
      },
      {
        q: 'How do you handle API downtime or failures?',
        a: 'Retry logic, alerting and failure handling are designed where appropriate. The exact pattern depends on the provider, the data and what should happen when a call fails.',
      },
      {
        q: 'Can you build a public API for our product?',
        a: 'Yes, where it is in scope. We design REST or GraphQL APIs with authentication, rate limiting, versioning and documentation appropriate to the audience.',
      },
    ],
  },
  {
    slug: 'seo-optimisation',
    title: 'SEO Optimisation',
    headline: 'Improve Search Visibility Without Ranking Guarantees',
    subheadline:
      'Technical and on-page SEO that improves how your site is crawled, understood and experienced.',
    description:
      'We deliver technical SEO audits, Core Web Vitals improvements, schema markup and content planning. Rankings depend on competition and search engines; we report the work and the measured changes honestly.',
    metaTitle: 'SEO Services India | Technical SEO, Local SEO, Content Strategy',
    metaDescription:
      'Technical SEO audits, Core Web Vitals improvements, schema markup, local SEO and content planning. Clear reporting without ranking guarantees.',
    keywords: [
      'SEO services India',
      'technical SEO India',
      'SEO company India',
      'local SEO India',
      'Core Web Vitals optimisation',
      'SEO agency India',
    ],
    stats: [
      { value: 'Technical', label: 'Audit' },
      { value: 'On-page', label: 'Foundation' },
      { value: 'Measured', label: 'Reporting' },
      { value: 'Honest', label: 'No ranking guarantees' },
    ],
    benefits: [
      {
        title: 'Technical SEO Audit',
        desc: 'A crawl of your site to identify broken links, duplicate content, missing metadata, indexing issues, slow pages and mobile problems, prioritised by likely impact.',
      },
      {
        title: 'Core Web Vitals Improvements',
        desc: 'We measure LCP, CLS and INP, improve the issues the audit identifies and re-test. Scores vary by test conditions; we do not guarantee a numeric score.',
      },
      {
        title: 'Schema Markup',
        desc: 'Structured data can help search engines understand the page where eligible. Rich results are controlled by the search engine and are not guaranteed.',
      },
      {
        title: 'Local SEO',
        desc: 'Google Business Profile improvements, consistent business information and local citation work. Results depend on competition and the accuracy of your details.',
      },
      {
        title: 'Content Planning',
        desc: 'Keyword research, topic clustering and article briefs aimed at useful search intent, not just traffic volume.',
      },
      {
        title: 'Clear Monthly Reporting',
        desc: 'Changes made, rankings observed and traffic trends in one report, with context about what can and cannot be attributed to the work.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'SEO Audit',
        desc: 'A technical audit of the existing site. Issues are identified and prioritised by likely impact and effort.',
      },
      {
        step: '02',
        title: 'Keyword Research',
        desc: 'We identify the searches your customers use, grouped by intent and competition, and focus on terms connected to a real business outcome.',
      },
      {
        step: '03',
        title: 'On-Page Optimisation',
        desc: 'Title tags, meta descriptions, headings, internal links, image alt text and structured data where appropriate.',
      },
      {
        step: '04',
        title: 'Technical Fixes',
        desc: 'Page speed, Core Web Vitals, mobile behaviour, crawlability and indexing issues are fixed in priority order.',
      },
      {
        step: '05',
        title: 'Content & Links',
        desc: 'Content briefs and outreach can be scoped monthly. We do not buy links or promise placements on specific sites.',
      },
    ],
    technologies: [
      'Google Search Console',
      'Ahrefs / Semrush',
      'Google Analytics 4',
      'PageSpeed Insights',
      'Schema.org',
      'IndexNow',
      'Next.js SEO',
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Timelines vary. Technical changes can be validated in Search Console relatively quickly; content and authority changes take longer to be evaluated. We do not promise fixed weeks or rankings.',
      },
      {
        q: 'Do you guarantee rankings?',
        a: 'No. We do not guarantee rankings or traffic. Search engines change their systems and competitors move too. We document the work, monitor agreed metrics and report changes honestly.',
      },
      {
        q: 'Can you do SEO for a new website?',
        a: 'Yes. Setting up structure, metadata, indexing and performance correctly at launch is usually easier than fixing them later, but it still does not guarantee rankings.',
      },
      {
        q: 'What is the difference between technical SEO and content SEO?',
        a: 'Technical SEO addresses crawling, indexing, speed and structure. Content SEO creates pages that answer search intent. Most sites need both, and the balance depends on the starting point.',
      },
    ],
  },
]
