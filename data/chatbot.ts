export interface ChatLink {
  label: string
  href: string
}

export interface ChatKnowledgeEntry {
  id: string
  /** Lower-case terms and phrases used by the offline matcher. */
  keywords: string[]
  answer: string
  links?: ChatLink[]
  followUps?: string[]
}

/**
 * Curated answers for the on-site assistant.
 *
 * This file is the single place to edit what Medha knows when the Groq API is
 * unavailable. Keep answers short, factual and in the brand voice. Update this
 * file whenever product availability, pricing or positioning changes.
 */
export const chatKnowledge: ChatKnowledgeEntry[] = [
  {
    id: 'greeting',
    keywords: [
      'hi',
      'hello',
      'hey',
      'namaste',
      'good morning',
      'good evening',
      'good afternoon',
    ],
    answer:
      "Hi, I'm Medha — Medhavya's AI assistant. I can help with our products, AI automation services, published pricing and the demo process. What business problem are you trying to solve?",
    followUps: [
      'What products do you offer?',
      'How much does StockFlow cost?',
      'What can you automate?',
    ],
  },
  {
    id: 'about',
    keywords: [
      'who are you',
      'about medhavya',
      'about you',
      'company',
      'founded',
      'where are you',
      'location',
      'noida',
      'india',
      'team',
    ],
    answer:
      'MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya) is a business software and AI automation company based in Noida, India, founded in 2019. We build subscription-style products, implement AI automation and develop custom ERP, CRM and business applications for clients in India and internationally. You work directly with the people doing the work.',
    links: [
      { label: 'About Medhavya', href: '/about' },
      { label: 'Selected work', href: '/portfolio' },
    ],
    followUps: ['What products do you offer?', 'Do you work with international clients?'],
  },
  {
    id: 'products',
    keywords: [
      'product',
      'products',
      'saas',
      'stockflow',
      'software you sell',
      'your software',
      'subscription',
    ],
    answer:
      'We currently present three products. StockFlow is our inventory management product in early access with guided demos. AI Lead Assistant is an implementation service for enquiry capture and follow-up. Document AI is still in development with a waitlist. Availability is labelled clearly on each page.',
    links: [
      { label: 'Explore products', href: '/products' },
      { label: 'StockFlow', href: '/products/stockflow' },
      { label: 'Compare pricing', href: '/pricing' },
    ],
    followUps: [
      'Is StockFlow available now?',
      'Can I use Document AI today?',
      'How do I book a demo?',
    ],
  },
  {
    id: 'stockflow',
    keywords: [
      'stockflow',
      'inventory',
      'stock',
      'inventory software',
      'stock management',
      'warehouse',
      'purchase',
      'supplier',
      'low stock',
    ],
    answer:
      'StockFlow brings products, stock movements, purchases, sales and supplier records into one dashboard, with low-stock alerts, reports and role-based access. It is in early access: you get a guided demo and scoped onboarding rather than self-serve signup. There is no online checkout on this site yet.',
    links: [
      { label: 'Explore StockFlow', href: '/products/stockflow' },
      { label: 'StockFlow pricing', href: '/pricing#stockflow' },
      { label: 'Book a StockFlow demo', href: '/book-demo?interest=Medhavya%20StockFlow' },
    ],
    followUps: [
      'How much does StockFlow cost?',
      'Can StockFlow handle multiple branches?',
      'Does StockFlow include GST?',
    ],
  },
  {
    id: 'stockflow-pricing',
    keywords: [
      'stockflow price',
      'stockflow cost',
      'inventory software price',
      'stock software cost',
    ],
    answer:
      'The proposed StockFlow launch plans are Starter at ₹999 per month for 2 users, Growth at ₹1,999 per month for 5 users, and Business at ₹3,999 per month for 10 users and multi-branch support. These are early-access prices confirmed manually, not an online subscription checkout.',
    links: [
      { label: 'StockFlow plans', href: '/pricing#stockflow' },
      { label: 'Join early access', href: '/book-demo?interest=Medhavya%20StockFlow' },
    ],
    followUps: ['Is there a free trial?', 'What is included in support?'],
  },
  {
    id: 'lead-assistant',
    keywords: [
      'ai lead assistant',
      'lead assistant',
      'lead capture',
      'qualify leads',
      'qualification',
      'crm',
      'lead management',
    ],
    answer:
      'AI Lead Assistant is an implementation service, not a self-serve product. We connect your website, WhatsApp or existing CRM to an AI-assisted workflow that answers approved questions, collects context, qualifies the enquiry and supports consistent follow-up. A person still owns commercial decisions.',
    links: [
      { label: 'AI Lead Assistant', href: '/products/ai-lead-assistant' },
      { label: 'Automation pricing', href: '/pricing#automation' },
    ],
    followUps: [
      'Can it connect to our CRM?',
      'Will the AI answer everything?',
      'How much does implementation cost?',
    ],
  },
  {
    id: 'document-ai',
    keywords: [
      'document ai',
      'document product',
      'invoice extraction product',
      'waitlist',
      'coming soon',
    ],
    answer:
      'Document AI is still in development. The intended product will extract structured information from invoices, purchase orders and recurring business documents, with confidence signals and a human review step. You can join the waitlist or ask for a custom document-automation implementation now.',
    links: [
      { label: 'Document AI and waitlist', href: '/products/document-ai' },
      { label: 'Document automation service', href: '/ai-automation/document-automation' },
    ],
    followUps: [
      'Can I use Document AI today?',
      'What documents can you process?',
      'How does human review work?',
    ],
  },
  {
    id: 'automation',
    keywords: [
      'automation',
      'automate',
      'ai automation',
      'business automation',
      'workflow automation',
      'what can you automate',
    ],
    answer:
      'We implement four practical automation services: WhatsApp Business Automation, AI Website Assistant, Lead Follow-up Automation and Document Processing Automation. Each starts from a real workflow, uses approved business information and keeps a human handover for sensitive requests.',
    links: [
      { label: 'Explore AI automation', href: '/ai-automation' },
      { label: 'Automation pricing', href: '/pricing#automation' },
    ],
    followUps: [
      'How much does automation cost?',
      'Can it work with WhatsApp?',
      'Is our data safe?',
    ],
  },
  {
    id: 'whatsapp',
    keywords: [
      'whatsapp',
      'whatsapp business',
      'whatsapp api',
      'whatsapp automation',
      'message automation',
    ],
    answer:
      'WhatsApp Business Automation connects an eligible WhatsApp Business number through the official API. It can acknowledge enquiries, answer approved questions, collect qualification details and hand over to your team. Meta approval is required, and API or message fees are separate from our implementation fee.',
    links: [
      { label: 'WhatsApp automation', href: '/ai-automation/whatsapp-automation' },
      { label: 'See pricing', href: '/pricing#automation' },
    ],
    followUps: [
      'Do you provide the WhatsApp number?',
      'What happens if the AI is unsure?',
      'How long does setup take?',
    ],
  },
  {
    id: 'website-assistant',
    keywords: [
      'website assistant',
      'website chatbot',
      'chatbot',
      'ai chatbot',
      'site assistant',
      'website chat',
    ],
    answer:
      'The AI Website Assistant answers visitor questions from approved website content, guides people to the right product or service and captures qualified enquiries. It is configured with guardrails and a clear human escalation route. Setup starts at ₹7,500, with monthly support from ₹2,500 plus AI usage.',
    links: [
      { label: 'AI Website Assistant', href: '/ai-automation/website-assistant' },
      { label: 'Automation pricing', href: '/pricing#automation' },
    ],
    followUps: [
      'Can it use our existing content?',
      'Will it replace our contact form?',
      'Does it support more than one language?',
    ],
  },
  {
    id: 'lead-follow-up',
    keywords: [
      'follow up',
      'follow-up',
      'followup',
      'reminder',
      'sales pipeline',
      'lead status',
      'follow up automation',
    ],
    answer:
      'Lead Follow-up Automation maps your sales stages and automates the repetitive parts: acknowledgement, scheduled reminders, task creation and status updates. Your team still owns the conversation, pricing and commercial commitments. Setup starts at ₹10,000, with support from ₹3,000 per month.',
    links: [
      { label: 'Lead Follow-up Automation', href: '/ai-automation/lead-follow-up' },
      { label: 'Automation pricing', href: '/pricing#automation' },
    ],
    followUps: [
      'Which CRM can you integrate with?',
      'Will messages send automatically?',
      'Can we keep our salespeople in control?',
    ],
  },
  {
    id: 'document-automation',
    keywords: [
      'document automation',
      'document processing',
      'invoice processing',
      'pdf extraction',
      'ocr',
      'extract data',
      'data entry',
    ],
    answer:
      'Document Processing Automation is a custom workflow around your actual documents: capture, classify, extract, review exceptions and export. Accuracy depends on document consistency and scan quality, so we test representative samples before committing. Setup starts at ₹15,000, with support from ₹4,500 per month; OCR and AI usage are separate.',
    links: [
      { label: 'Document automation', href: '/ai-automation/document-automation' },
      { label: 'Document AI product', href: '/products/document-ai' },
    ],
    followUps: [
      'Can you process any PDF?',
      'Is human review included?',
      'Where is the extracted data stored?',
    ],
  },
  {
    id: 'solutions',
    keywords: [
      'industry',
      'industries',
      'solutions',
      'retail',
      'wholesale',
      'distribution',
      'manufacturing',
      'real estate',
      'school',
      'daycare',
      'society',
      'residential',
    ],
    answer:
      'We focus on retail and wholesale, distribution, small manufacturing, real estate, schools and daycare, and residential societies. StockFlow fits some inventory-led workflows; the other paths are usually custom implementations combining products, automation and ERP or CRM work. Custom Solution is used where a ready product does not fit.',
    links: [
      { label: 'Industry solutions', href: '/solutions' },
      { label: 'Explore products', href: '/products' },
    ],
    followUps: [
      'Do you only work with these industries?',
      'Can the software follow our own process?',
      'How do we start?',
    ],
  },
  {
    id: 'pricing',
    keywords: [
      'price',
      'pricing',
      'cost',
      'budget',
      'charge',
      'quote',
      'rate',
      'how much',
      'expensive',
      'affordable',
    ],
    answer:
      'Published starting points: StockFlow plans are ₹999, ₹1,999 and ₹3,999 per month. Automation setup ranges from ₹7,500 to ₹15,000, with monthly support from ₹2,500 to ₹4,500. Custom development starts at ₹15,000–₹30,000 for a focused scope and ₹50,000–₹1,50,000 for a business application. Third-party usage and taxes are separate.',
    links: [
      { label: 'See full pricing', href: '/pricing' },
      { label: 'Book a free demo', href: '/book-demo' },
    ],
    followUps: [
      'Are these final prices?',
      'What is billed separately?',
      'Is online payment available?',
    ],
  },
  {
    id: 'payment',
    keywords: [
      'payment',
      'pay',
      'checkout',
      'online payment',
      'subscription billing',
      'card',
      'upi',
      'bank transfer',
      'invoice',
    ],
    answer:
      'No online checkout or automatic subscription billing is active on this website. StockFlow early-access plans and project engagements are confirmed in writing and invoiced manually. Please do not send payment details through the chat or demo form.',
    links: [
      { label: 'Pricing and billing notes', href: '/pricing' },
      { label: 'Refund policy', href: '/refund' },
    ],
    followUps: ['How does StockFlow onboarding work?', 'What are the payment terms?'],
  },
  {
    id: 'custom-software',
    keywords: [
      'custom software',
      'custom development',
      'web development',
      'website',
      'web app',
      'next.js',
      'application',
      'development service',
    ],
    answer:
      'Custom software development remains a core part of Medhavya. We build websites, web applications, portals and integrations with a written scope, milestone plan and handover documentation. Starting ranges depend on complexity; the final price is fixed in writing before development.',
    links: [
      { label: 'Custom software services', href: '/services' },
      { label: 'Development pricing', href: '/pricing#custom' },
    ],
    followUps: [
      'Do you build ERP systems?',
      'How long does a project take?',
      'Do you build on WordPress?',
    ],
  },
  {
    id: 'erp-crm',
    keywords: [
      'erp',
      'crm',
      'enterprise resource',
      'billing',
      'inventory system',
      'custom erp',
      'custom crm',
      'operations software',
    ],
    answer:
      'We build custom ERP and CRM systems around your roles, approvals, documents and exceptions. A focused ERP or CRM module is scoped before modules are proposed, so you do not pay for features the team will not use. StockFlow may cover simpler inventory needs; larger requirements are custom work.',
    links: [
      { label: 'ERP systems', href: '/services/erp-systems' },
      { label: 'CRM solutions', href: '/services/crm-solutions' },
      { label: 'Industry solutions', href: '/solutions' },
    ],
    followUps: [
      'How much does an ERP cost?',
      'Can it support multiple branches?',
      'Can you migrate our spreadsheet data?',
    ],
  },
  {
    id: 'process',
    keywords: [
      'process',
      'how do you work',
      'workflow',
      'stages',
      'discovery',
      'sprints',
      'communication',
      'how it works',
    ],
    answer:
      'Five steps: understand your business, identify opportunities for automation, recommend the right software, implement and integrate, then support and improve. Scope, decisions and pricing are written down, and third-party costs stay visible.',
    links: [
      { label: 'See the process', href: '/#process' },
      { label: 'Start with a demo', href: '/book-demo' },
    ],
    followUps: ['What happens in discovery?', 'Do you provide support after launch?'],
  },
  {
    id: 'timeline',
    keywords: [
      'how long',
      'timeline',
      'duration',
      'weeks',
      'delivery time',
      'when can you start',
      'deadline',
    ],
    answer:
      'Timelines depend on scope, approvals and integrations. A focused automation or product onboarding starts with discovery and a tested launch phase; custom software is planned in milestones. We confirm dates in writing after discovery rather than promising a delivery date before understanding the work.',
    links: [
      { label: 'How implementation works', href: '/ai-automation#implementation' },
      { label: 'Book a free demo', href: '/book-demo' },
    ],
    followUps: ['What does the process look like?', 'Can you start next week?'],
  },
  {
    id: 'support',
    keywords: [
      'support',
      'maintenance',
      'after launch',
      'post launch',
      'warranty',
      'retainer',
      'bug fix',
    ],
    answer:
      'Implementation includes testing and launch support. After launch, optional monthly support covers monitoring, maintenance, small improvements and support requests within an agreed scope. It does not include large new features or third-party platform, message, AI usage or hosting charges.',
    links: [
      { label: 'Support notes', href: '/pricing#charges' },
      { label: 'Documentation', href: '/documentation' },
    ],
    followUps: ['What is included in custom project support?', 'Can we change scope later?'],
  },
  {
    id: 'demo',
    keywords: [
      'demo',
      'book a demo',
      'book demo',
      'consultation',
      'meeting',
      'call',
      'appointment',
      'see the product',
    ],
    answer:
      'You can request a free demo through the form on this site. Tell us your business, the process you want to improve and the tools you use today. A teammate reviews the request and replies within two business hours, Monday–Friday, 9:00–18:00 IST. No payment details are requested.',
    links: [
      { label: 'Book a free demo', href: '/book-demo' },
      { label: 'Contact the team', href: '/contact' },
    ],
    followUps: ['What happens after I submit?', 'What should I include in my requirement?'],
  },
  {
    id: 'contact',
    keywords: [
      'contact',
      'email',
      'whatsapp',
      'phone',
      'talk to human',
      'speak to someone',
      'human',
      'support contact',
    ],
    answer:
      'Email shivajitiwari@medhavya.com or WhatsApp and call +91 85956 92452. We aim to reply within two business hours, Monday–Friday, 9:00–18:00 IST. For a product demo or scoped recommendation, the demo form captures the useful context.',
    links: [
      { label: 'Book a free demo', href: '/book-demo' },
      { label: 'Contact form', href: '/contact' },
      {
        label: 'WhatsApp us',
        href: 'https://wa.me/918595692452?text=Hi%20Medhavya%2C%20I%27d%20like%20to%20discuss%20my%20business%20requirements.',
      },
      { label: 'Email us', href: 'mailto:shivajitiwari@medhavya.com' },
    ],
    followUps: ['What should I include in a brief?', 'How much does a project cost?'],
  },
  {
    id: 'brief',
    keywords: [
      'brief',
      'what should i include',
      'how to start',
      'get started',
      'next step',
      'requirement',
    ],
    answer:
      'A useful first brief covers the business process you want to improve, who uses it today, the tools involved, and the outcome that matters most. A timeline or budget range helps but is not required. Please do not include passwords, payment details or sensitive personal data.',
    links: [{ label: 'Send a demo request', href: '/book-demo' }],
  },
  {
    id: 'documentation',
    keywords: [
      'documentation',
      'docs',
      'user guide',
      'manual',
      'handover',
      'api docs',
      'help centre',
    ],
    answer:
      'There is no public StockFlow help centre yet. Early-access onboarding includes a guided walkthrough and a written setup note. AI automation handover covers approved knowledge, escalation rules and testing. Custom projects include scope, architecture, deployment and administrator documentation as listed in the proposal.',
    links: [
      { label: 'Documentation overview', href: '/documentation' },
      { label: 'Ask a documentation question', href: '/book-demo' },
    ],
    followUps: ['What documentation comes with a custom project?', 'Can we get API documentation?'],
  },
  {
    id: 'security',
    keywords: [
      'security',
      'data safety',
      'data security',
      'privacy',
      'nda',
      'confidential',
      'gdpr',
      'data protection',
    ],
    answer:
      'We design for least-privilege access, role-based permissions, encrypted connections and controlled storage. The exact controls depend on the system and hosting environment. We do not claim certifications or compliance standards that have not been formally obtained for a specific engagement, and we can discuss an NDA before detailed discovery.',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Discuss security', href: '/contact' },
    ],
  },
  {
    id: 'guarantee',
    keywords: [
      'guarantee',
      'refund',
      'risk',
      'not happy',
      'quality',
      'results',
    ],
    answer:
      'We reduce risk with a written scope, staged reviews, testing with real scenarios and an agreed support scope. We do not promise revenue, conversion, ranking or guaranteed business outcomes. Refund terms are set out in the refund policy and the engagement agreement.',
    links: [
      { label: 'Refund policy', href: '/refund' },
      { label: 'See the process', href: '/#process' },
    ],
  },
  {
    id: 'portfolio',
    keywords: [
      'portfolio',
      'projects',
      'examples',
      'case study',
      'case studies',
      'work',
      'previous clients',
    ],
    answer:
      'The portfolio separates Medhavya-owned products from client projects. StockFlow, AI Lead Assistant and Document AI are our products; the client section lists delivered projects with their technology and available links.',
    links: [
      { label: 'View portfolio', href: '/portfolio' },
      { label: 'Read client feedback', href: '/#testimonials' },
    ],
    followUps: ['Can you show a similar project?', 'Do you work with startups?'],
  },
  {
    id: 'testimonials',
    keywords: [
      'testimonial',
      'review',
      'reviews',
      'clients',
      'references',
      'trust',
    ],
    answer:
      'The site includes verified feedback from long-term clients in photography, real estate and health and wellness e-commerce, with the industry and project context shown next to each quote. We do not publish invented ratings or client logos.',
    links: [{ label: 'Read client feedback', href: '/#testimonials' }],
  },
  {
    id: 'international',
    keywords: [
      'international',
      'outside india',
      'usa',
      'us clients',
      'uk',
      'uae',
      'dubai',
      'australia',
      'timezone',
      'time zone',
      'remote',
    ],
    answer:
      'Yes. We work with clients across India, the US, UK, UAE and Australia. Communication is in English, meetings are scheduled around your timezone, and delivery is remote with regular reviews and async updates.',
    links: [
      { label: 'Client feedback', href: '/#testimonials' },
      { label: 'Start a conversation', href: '/contact' },
    ],
  },
  {
    id: 'tech',
    keywords: [
      'technology',
      'tech stack',
      'stack',
      'tools',
      'database',
      'postgres',
      'node',
      'tailwind',
      'hosting',
      'aws',
      'vercel',
      'azure',
      'openai',
      'langchain',
    ],
    answer:
      'Our core stack is Next.js, React, TypeScript, Tailwind CSS, Node.js/NestJS, Python/FastAPI, PostgreSQL and MongoDB. For AI work we use approved model providers, retrieval and controlled automation patterns. We deploy to Vercel, AWS or Azure depending on the project requirements.',
    links: [{ label: 'Technology and services', href: '/services' }],
  },
  {
    id: 'website',
    keywords: [
      'website',
      'landing page',
      'marketing site',
      'web design',
      'redesign',
      'wordpress',
    ],
    answer:
      'We build custom business websites and web applications on Next.js rather than WordPress templates. Scope can include responsive design, enquiry forms, technical SEO, analytics and deployment. Pricing starts at ₹15,000–₹30,000 for a focused website scope.',
    links: [
      { label: 'Web development', href: '/services/web-development' },
      { label: 'Development pricing', href: '/pricing#custom' },
    ],
    followUps: ['Can I edit the site myself?', 'Do you handle hosting?'],
  },
  {
    id: 'hosting',
    keywords: [
      'hosting',
      'domain',
      'deploy',
      'deployment',
      'ssl',
      'server',
      'maintenance hosting',
    ],
    answer:
      'We can deploy to Vercel, AWS or Azure and set up the domain, SSL and deployment process. Hosting is billed at provider cost or on your own account. Ongoing hosting management can be included in a support scope.',
    links: [{ label: 'Ask about deployment', href: '/contact' }],
  },
  {
    id: 'blog',
    keywords: [
      'blog',
      'article',
      'guide',
      'insights',
      'resources',
      'read',
    ],
    answer:
      'The blog covers business software, AI automation, ERP and product decisions. It is one place to check how we think about practical implementation before a call.',
    links: [{ label: 'Read the blog', href: '/blog' }],
  },
  {
    id: 'careers',
    keywords: [
      'career',
      'job',
      'hiring',
      'internship',
      'work with you',
      'join',
    ],
    answer:
      'We are a small team and hire selectively. Send your portfolio and a short note about what you have shipped to shivajitiwari@medhavya.com. We keep strong profiles on file even when there is no open role.',
    links: [{ label: 'Email the team', href: 'mailto:shivajitiwari@medhavya.com' }],
  },
  {
    id: 'identity',
    keywords: [
      'are you human',
      'are you real',
      'ai assistant',
      'bot',
      'chatbot',
      'medha',
      'who is medha',
    ],
    answer:
      "I'm Medha, Medhavya's AI assistant. I answer from the company's published product, pricing and process information. For anything project-specific, a human teammate will follow up — usually within two business hours.",
    links: [{ label: 'Talk to the team', href: '/book-demo' }],
  },
  {
    id: 'costs',
    keywords: [
      'cost',
      'costs',
      'pricing',
      'price',
      'prices',
      'how much',
      'fee',
      'fees',
      'budget',
      'investment',
      'minimum',
      'quote',
    ],
    answer:
      'We scope every engagement before quoting. Published starting points: a focused website build from ₹15,000, AI automation setup projects starting from ₹7,500 for focused assistant scopes, and ERP or CRM systems quoted from a custom baseline. Exact quotes come from a scoped discovery, and published plans are on the pricing page.',
    links: [{ label: 'See pricing', href: '/pricing' }],
    followUps: ['What does the AI automation setup include?', 'How is the delivery timeline structured?'],
  },
  {
    id: 'integrations',
    keywords: [
      'integrate',
      'integration',
      'integrations',
      'crm',
      'erp',
      'api',
      'apis',
      'zapier',
      'salesforce',
      'hubspot',
      'quickbooks',
      'slack',
      'whatsapp api',
      'sync',
    ],
    answer:
      'We connect your stack through APIs and middleware. Common integration targets include CRMs such as Salesforce and HubSpot, ERP and accounting tools such as QuickBooks, plus Slack and the WhatsApp Business API for automation handoffs. Custom connection scope is confirmed during the discovery sprint.',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'AI automation', href: '/ai-automation' },
    ],
  },
]

export const chatFallback = {
  answer:
    "I don't have a reliable answer for that one yet. I can help with products, AI automation, pricing, availability, implementation and support — or put you in touch with the team directly.",
  links: [
    { label: 'Book a free demo', href: '/book-demo' },
    { label: 'Explore products', href: '/products' },
    {
      label: 'WhatsApp us',
      href: 'https://wa.me/918595692452?text=Hi%20Medhavya%2C%20I%27d%20like%20to%20ask%20a%20question.',
    },
  ] as ChatLink[],
  followUps: [
    'What products do you offer?',
    'How much does StockFlow cost?',
    'What can you automate?',
  ],
}
