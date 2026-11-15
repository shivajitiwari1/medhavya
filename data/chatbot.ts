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
 * unavailable. Keep answers short, factual and in the brand voice.
 */
export const chatKnowledge: ChatKnowledgeEntry[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening', 'good afternoon'],
    answer:
      "Hi, I'm Medha — Medhavya's AI assistant. I can help with services, timelines, pricing ranges and how we work. What are you trying to build?",
    followUps: ['What do you build?', 'How much does a website cost?', 'How long does an ERP take?'],
  },
  {
    id: 'about',
    keywords: ['who are you', 'about medhavya', 'about you', 'company', 'founded', 'where are you', 'location', 'noida', 'india', 'team'],
    answer:
      'Medhavya is an AI-first software studio based in Noida, India, founded in 2019. We design and build production web apps, AI automation, ERPs, CRMs and SaaS products for clients in India, the US, UK, UAE and Australia. The team is deliberately small and senior — you work directly with the people building your product.',
    links: [
      { label: 'About Medhavya', href: '/about' },
      { label: 'Selected work', href: '/portfolio' },
    ],
    followUps: ['What services do you offer?', 'Do you work with international clients?'],
  },
  {
    id: 'services',
    keywords: ['services', 'what do you do', 'what do you build', 'help with', 'offer', 'capabilities'],
    answer:
      'We cover eight core areas: web development, Next.js applications, AI automation, ERP systems, CRM solutions, SaaS development, API integrations and SEO. Most projects combine two or three — for example an ERP with a WhatsApp CRM and AI invoice processing.',
    links: [
      { label: 'Explore services', href: '/services' },
      { label: 'AI automation', href: '/services/ai-automation' },
      { label: 'ERP systems', href: '/services/erp-systems' },
    ],
    followUps: ['How much does an ERP cost?', 'Can you build an AI chatbot?'],
  },
  {
    id: 'pricing',
    keywords: ['price', 'pricing', 'cost', 'budget', 'charge', 'quote', 'rate', 'how much', 'expensive', 'affordable'],
    answer:
      'Published ranges: Starter websites are ₹15k–₹30k ($200–$400), Growth web apps are ₹50k–₹1.5L ($600–$2,000), and Enterprise systems are quoted per scope. Every engagement starts with a written scope, so the final number is fixed before work begins.',
    links: [
      { label: 'See pricing', href: '/#pricing' },
      { label: 'Request a quote', href: '/contact' },
    ],
    followUps: ['What is included in a website?', 'How do payments work?'],
  },
  {
    id: 'website',
    keywords: ['website', 'landing page', 'brochure site', 'marketing site', 'web design', 'redesign', 'wordpress'],
    answer:
      'A custom business website typically runs 2–3 weeks and starts at ₹15,000 / $200 for the Starter scope. You get custom design, responsive build, contact form, SEO baseline and analytics. We build on Next.js rather than WordPress, so pages are faster and need less maintenance.',
    links: [
      { label: 'Web development', href: '/services/web-development' },
      { label: 'Get a website quote', href: '/contact?service=web-development' },
    ],
    followUps: ['Can I edit the site myself?', 'Do you handle hosting?'],
  },
  {
    id: 'erp',
    keywords: ['erp', 'inventory', 'stock', 'manufacturing', 'billing', 'accounting', 'tally', 'gst', 'purchase order'],
    answer:
      'We build custom ERPs for manufacturers, distributors and growing enterprises — inventory, purchase orders, billing, GST reports, roles and real-time dashboards. A core ERP usually takes 4–12 weeks depending on modules. Data migration from Tally or Excel is included.',
    links: [
      { label: 'ERP systems', href: '/services/erp-systems' },
      { label: 'Discuss your ERP', href: '/contact?service=erp-systems' },
    ],
    followUps: ['Can it work on mobile?', 'How much does an ERP cost?'],
  },
  {
    id: 'erp-price',
    keywords: ['erp cost', 'erp price', 'erp budget', 'inventory software cost'],
    answer:
      'Most custom ERPs land in the ₹1.5L–₹6L range depending on modules, roles and integrations. A focused inventory + billing system sits at the lower end; multi-branch operations with production planning and accounting sit higher. We scope it in writing after a process-mapping call.',
    links: [
      { label: 'ERP details', href: '/services/erp-systems' },
      { label: 'Book a scoping call', href: '/contact?service=erp-systems' },
    ],
  },
  {
    id: 'ai',
    keywords: ['ai', 'automation', 'chatbot', 'openai', 'llm', 'gpt', 'agent', 'langchain', 'document processing', 'invoice processing'],
    answer:
      'Yes — AI automation is one of our core services. We build custom chatbots, invoice and document processing, lead scoring, support triage and workflow automation using OpenAI, LangChain and your existing tools. Most engagements start with one high-ROI automation (3–5 weeks), then scale.',
    links: [
      { label: 'AI automation', href: '/services/ai-automation' },
      { label: 'Book an AI audit', href: '/contact?service=ai-automation' },
    ],
    followUps: ['Is my data safe?', 'How accurate is document processing?'],
  },
  {
    id: 'saas',
    keywords: ['saas', 'mvp', 'multi tenant', 'subscription', 'product', 'startup product', 'billing'],
    answer:
      'We take SaaS products from idea to launch — multi-tenant architecture, auth, Stripe/Razorpay billing, admin panel and analytics. A typical MVP takes 12–16 weeks and starts around ₹3L / $3.5k. We scope the smallest version that can win paying customers first.',
    links: [
      { label: 'SaaS development', href: '/services/saas-development' },
      { label: 'Discuss your MVP', href: '/contact?service=saas-development' },
    ],
    followUps: ['Do you help with product strategy?', 'What happens after launch?'],
  },
  {
    id: 'crm',
    keywords: ['crm', 'leads', 'sales pipeline', 'whatsapp business', 'follow up', 'sales automation'],
    answer:
      'We build custom CRMs with lead pipelines, automated follow-ups, sales analytics, quotes/invoices and WhatsApp Business API integration. It fits your actual sales stages instead of forcing your team into a generic tool. Typical build: 4–8 weeks.',
    links: [
      { label: 'CRM solutions', href: '/services/crm-solutions' },
      { label: 'Talk about CRM', href: '/contact?service=crm-solutions' },
    ],
  },
  {
    id: 'api',
    keywords: ['api', 'integration', 'integrate', 'razorpay', 'stripe', 'payment gateway', 'webhook', 'shiprocket', 'zoho', 'shopify'],
    answer:
      'We integrate payment gateways, logistics, ERPs, CRMs, WhatsApp and custom systems — including poorly documented APIs. Integrations typically take 2–4 weeks and include retry logic, error alerts and documentation. If it has an API, we can probably connect it.',
    links: [
      { label: 'API integrations', href: '/services/api-integrations' },
      { label: 'Describe your integration', href: '/contact?service=api-integrations' },
    ],
  },
  {
    id: 'seo',
    keywords: ['seo', 'rank', 'google', 'search', 'traffic', 'keywords', 'core web vitals', 'pagespeed'],
    answer:
      'We handle technical SEO, Core Web Vitals, schema markup, local SEO and content strategy. Technical fixes usually show in 4–8 weeks; content and authority take 3–6 months. We do not promise specific rankings — no ethical agency can — but we do report traffic and lead movement monthly.',
    links: [
      { label: 'SEO services', href: '/services/seo-optimisation' },
      { label: 'Request an SEO audit', href: '/contact?service=seo-optimisation' },
    ],
  },
  {
    id: 'nextjs',
    keywords: ['next.js', 'nextjs', 'react', 'typescript', 'app router', 'server components', 'framework', 'nestjs', 'fastapi', 'graphql'],
    answer:
      'Next.js with TypeScript is our default for web products. It gives server rendering for SEO, fast page loads and a clean path to APIs. We also use NestJS, Python/FastAPI, PostgreSQL/Prisma, GraphQL and Tailwind CSS, and deploy to Vercel, AWS or Azure.',
    links: [
      { label: 'Next.js development', href: '/services/nextjs-development' },
      { label: 'See our stack', href: '/#tech' },
    ],
  },
  {
    id: 'timeline',
    keywords: ['how long', 'timeline', 'duration', 'weeks', 'delivery time', 'when can you start', 'deadline'],
    answer:
      'Websites take about 2–3 weeks. Web apps and CRMs take 4–8 weeks. ERPs take 4–12 weeks and SaaS MVPs 12–16 weeks. We confirm a dated plan after discovery and share a staging link every week, so you always see real progress.',
    links: [
      { label: 'Our process', href: '/#process' },
      { label: 'Check availability', href: '/contact' },
    ],
    followUps: ['What does the process look like?', 'Can you start next week?'],
  },
  {
    id: 'process',
    keywords: ['process', 'how do you work', 'workflow', 'stages', 'discovery', 'sprints', 'communication'],
    answer:
      'Five stages: Discover, Architect, Design, Build, Launch. You get a written scope, weekly demos, a live staging link and a clean handover with documentation. No black boxes and no surprise change orders.',
    links: [
      { label: 'See the process', href: '/#process' },
      { label: 'Start with a call', href: '/contact' },
    ],
  },
  {
    id: 'tech',
    keywords: ['technology', 'tech stack', 'stack', 'tools', 'database', 'postgres', 'node', 'tailwind', 'hosting', 'aws', 'vercel', 'azure', 'langgraph', 'bedrock', 'fastapi', 'nestjs'],
    answer:
      'Core stack: Next.js, React, TypeScript, Tailwind CSS, Node.js/NestJS, Python/FastAPI, PostgreSQL/Prisma, MongoDB and GraphQL. For AI we use OpenAI, LangGraph, LangChain, RAG, MCP and AWS Bedrock. We deploy on Vercel, AWS or Azure with CI/CD, monitoring and SSL included.',
    links: [{ label: 'Technology we use', href: '/#tech' }],
  },
  {
    id: 'international',
    keywords: ['international', 'outside india', 'usa', 'us clients', 'uk', 'uae', 'dubai', 'australia', 'timezone', 'time zone', 'remote'],
    answer:
      'Yes. We work with clients across India, the US, UK, UAE and Australia. Communication is in English, meetings are scheduled around your timezone, and delivery is fully remote with weekly demos and async updates.',
    links: [
      { label: 'Client stories', href: '/#testimonials' },
      { label: 'Start a conversation', href: '/contact' },
    ],
  },
  {
    id: 'revisions',
    keywords: ['revision', 'revisions', 'changes', 'iterations', 'feedback rounds'],
    answer:
      'Starter includes one revision round, Growth includes three, and Enterprise is unlimited within the agreed scope. Design is approved in Figma before development, which keeps revision cycles short and predictable.',
    links: [{ label: 'Compare plans', href: '/#pricing' }],
  },
  {
    id: 'support',
    keywords: ['support', 'maintenance', 'after launch', 'post launch', 'warranty', 'retainer', 'bug fix'],
    answer:
      'Every project includes a support window — 30 days on Starter, 90 days on Growth and up to a year on Enterprise. After that, monthly maintenance retainers cover fixes, updates and small feature additions.',
    links: [{ label: 'Ask about support', href: '/contact' }],
  },
  {
    id: 'payment',
    keywords: ['payment', 'pay', 'upfront', 'installment', 'milestone', 'invoice', 'upi', 'bank transfer'],
    answer:
      'Most projects are 50% upfront and 50% on delivery. Enterprise work uses milestone-based payments. We accept bank transfer, UPI and international wire. Every invoice and scope is documented.',
    links: [{ label: 'Discuss terms', href: '/contact' }],
  },
  {
    id: 'hosting',
    keywords: ['hosting', 'domain', 'deploy', 'deployment', 'ssl', 'server', 'maintenance hosting'],
    answer:
      'Yes — we handle deployment to Vercel or AWS, domain setup, SSL and CI/CD. Hosting is billed at cost (or on your own account) and we can manage it for you after launch.',
    links: [{ label: 'Ask about deployment', href: '/contact' }],
  },
  {
    id: 'portfolio',
    keywords: ['portfolio', 'projects', 'examples', 'case study', 'case studies', 'work', 'demos', 'previous clients'],
    answer:
      'There are 18 live projects on the portfolio, including an electricity-bill portal for a 350-home community, a stock ERP, a school ERP, an AI trading platform, a life-insurance SaaS, a global recipe platform and a B2B parts store. Each card links to a live demo or walkthrough video.',
    links: [
      { label: 'View portfolio', href: '/portfolio' },
      { label: 'Client testimonials', href: '/#testimonials' },
    ],
    followUps: ['Can you show a similar project?', 'Do you work with startups?'],
  },
  {
    id: 'testimonials',
    keywords: ['testimonial', 'review', 'reviews', 'clients', 'references', 'trust'],
    answer:
      'Clients include Perezcano Photography in Mexico (4 years), Trumark Homes in the US (2.5 years) and Gleeful Supplements in the US (2 years). Their feedback is on the home page — long relationships built on shipped work, not one-off projects.',
    links: [{ label: 'Read client stories', href: '/#testimonials' }],
  },
  {
    id: 'contact',
    keywords: ['contact', 'call', 'email', 'whatsapp', 'phone', 'talk to human', 'speak to someone', 'book a call', 'consultation', 'meeting'],
    answer:
      'You can send a brief through the contact form, email shivajitiwari@medhavya.com, or WhatsApp +91 85956 92452. We reply within two business hours, Monday–Friday, 9:00–18:00 IST.',
    links: [
      { label: 'Contact form', href: '/contact' },
      { label: 'WhatsApp us', href: 'https://wa.me/918595692452?text=Hi%20Medhavya%2C%20I%27d%20like%20to%20discuss%20a%20project.' },
      { label: 'Email us', href: 'mailto:shivajitiwari@medhavya.com' },
    ],
    followUps: ['What should I include in a brief?', 'How much does a project cost?'],
  },
  {
    id: 'brief',
    keywords: ['brief', 'what should i include', 'how to start', 'get started', 'next step', 'requirement'],
    answer:
      'A useful first brief covers three things: what the system should do, who will use it, and your target timeline/budget range. Links to existing tools or a rough wireframe help. If you do not have all of that yet, we can work it out on a 20-minute call.',
    links: [{ label: 'Send a brief', href: '/contact' }],
  },
  {
    id: 'blog',
    keywords: ['blog', 'article', 'guide', 'insights', 'resources', 'read'],
    answer:
      'The blog covers custom ERP benefits, AI automation ROI, Next.js vs WordPress, SaaS launch playbooks and WhatsApp CRM integration — written by the team, not generated filler.',
    links: [{ label: 'Read the blog', href: '/blog' }],
  },
  {
    id: 'security',
    keywords: ['security', 'data safety', 'privacy', 'nda', 'confidential', 'gdpr', 'data protection'],
    answer:
      'We can sign an NDA before discovery, keep your data in your own database/cloud, and deploy AI models privately when required. We do not train models on client data. Access is role-based and credentials stay with your team.',
    links: [{ label: 'Discuss security', href: '/contact' }],
  },
  {
    id: 'guarantee',
    keywords: ['guarantee', 'refund', 'risk', 'what if i am not happy', 'quality'],
    answer:
      'We de-risk projects with a written scope, Figma approval before development, weekly demos and staged payments. If something is not right, we fix it within the agreed revision rounds. We do not promise specific SEO rankings or revenue outcomes.',
    links: [{ label: 'Read our process', href: '/#process' }],
  },
  {
    id: 'careers',
    keywords: ['career', 'job', 'hiring', 'internship', 'work with you', 'join'],
    answer:
      'We are a small senior team and hire selectively. Send your portfolio and a short note about what you have shipped to shivajitiwari@medhavya.com — we keep good profiles on file even when there is no open role.',
    links: [{ label: 'Email the team', href: 'mailto:shivajitiwari@medhavya.com' }],
  },
  {
    id: 'identity',
    keywords: ['are you human', 'are you real', 'ai assistant', 'bot', 'chatbot', 'medha', 'who is medha'],
    answer:
      "I'm Medha, Medhavya's AI assistant. I answer from the studio's published services, pricing and process information. For anything project-specific, a human teammate will follow up — usually within two business hours.",
    links: [{ label: 'Talk to the team', href: '/contact' }],
  },
]

export const chatFallback = {
  answer:
    "I don't have a reliable answer for that one yet. I can help with services, pricing, timelines, technology, process and portfolio questions — or put you in touch with the team directly.",
  links: [
    { label: 'Send a message', href: '/contact' },
    { label: 'WhatsApp us', href: 'https://wa.me/918595692452?text=Hi%20Medhavya%2C%20I%27d%20like%20to%20ask%20a%20question.' },
  ] as ChatLink[],
  followUps: ['What services do you offer?', 'How much does a website cost?', 'How long does a project take?'],
}
