import { Bot, Boxes, FileText } from 'lucide-react'
import type { Product } from '@/types'

export const products: Product[] = [
  {
    id: 'stockflow',
    slug: 'stockflow',
    name: 'Medhavya StockFlow',
    shortName: 'StockFlow',
    category: 'Inventory Management SaaS',
    description:
      'Manage products, purchases, sales and stock from one central dashboard.',
    overview:
      'StockFlow is Medhavya’s inventory management product for businesses that have outgrown spreadsheets and scattered WhatsApp updates. It brings products, stock movements, purchasing, sales and supplier records into one structured workspace.',
    problem:
      'Stock records live in multiple spreadsheets. Staff re-enter the same data, low-stock items are discovered late, and owners cannot see what is actually available without calling the warehouse.',
    features: [
      'Product management',
      'Inventory tracking',
      'Purchase management',
      'Sales management',
      'Supplier management',
      'Stock alerts',
      'Business reports',
      'Multi-user access',
    ],
    benefits: [
      {
        title: 'One source of stock truth',
        description:
          'Products, purchases, sales and adjustments update the same inventory record instead of separate files.',
      },
      {
        title: 'Fewer avoidable stockouts',
        description:
          'Low-stock thresholds and alerts give the team time to reorder before a fast-moving item runs out.',
      },
      {
        title: 'Clearer purchasing decisions',
        description:
          'Supplier and purchase history sits next to current stock, so reordering is based on records rather than memory.',
      },
      {
        title: 'Owner visibility without calls',
        description:
          'Role-based access and reports help owners and managers review operations without interrupting the warehouse.',
      },
    ],
    availability: 'early-access',
    availabilityLabel: 'Early access · guided demos',
    ctaLabel: 'Book a StockFlow demo',
    secondaryCtaLabel: 'View StockFlow pricing',
    secondaryCtaHref: '/pricing#stockflow',
    icon: Boxes,
    preview: 'stockflow',
    bestFor: [
      'Retail and wholesale businesses',
      'Distributors with multiple SKUs',
      'Small manufacturers tracking raw materials',
      'Teams replacing spreadsheet-based stock records',
    ],
    faqs: [
      {
        question: 'Can I try StockFlow before purchasing?',
        answer:
          'StockFlow is currently in early access. We offer a guided product demo and a scoped pilot onboarding instead of self-serve signup. You can request a demo through this site and we will confirm whether your workflow is a good fit.',
      },
      {
        question: 'Is StockFlow a fully live self-serve SaaS product?',
        answer:
          'No. StockFlow is being onboarded with early-access businesses. The plans shown are proposed launch prices, and this website does not process subscription payments or create accounts automatically.',
      },
      {
        question: 'Can StockFlow handle multiple branches?',
        answer:
          'Multi-branch support is planned for the Business plan. Branch setup, transfers and access rules are confirmed during onboarding because they depend on how your business operates.',
      },
      {
        question: 'Can StockFlow be customised for our workflow?',
        answer:
          'Early-access onboarding can include configured fields, categories, roles and reports. Larger integrations or new modules are quoted separately as custom development.',
      },
      {
        question: 'Does StockFlow include GST or accounting?',
        answer:
          'StockFlow focuses on products, inventory, purchasing, sales, suppliers and reports. Tax or accounting integrations are scoped separately and are not presented as standard features until implemented for your setup.',
      },
    ],
    metaTitle: 'StockFlow — Inventory Management Software for Growing Businesses',
    metaDescription:
      'Medhavya StockFlow brings products, inventory, purchases, sales, suppliers and stock reports into one dashboard. Early-access demos available.',
  },
  {
    id: 'ai-lead-assistant',
    slug: 'ai-lead-assistant',
    name: 'Medhavya AI Lead Assistant',
    shortName: 'AI Lead Assistant',
    category: 'AI Lead Management',
    description:
      'Capture customer enquiries, qualify leads and automate follow-ups.',
    overview:
      'Medhavya AI Lead Assistant is an implementation service that connects your website, WhatsApp or existing CRM to an AI-assisted lead workflow. It answers common questions, collects useful context and helps your team follow up consistently.',
    problem:
      'Enquiries arrive across forms, WhatsApp and email. Responses are delayed, qualification is inconsistent, and follow-ups depend on someone remembering to send the next message.',
    features: [
      'Website enquiry capture',
      'AI-powered FAQ responses',
      'Lead qualification',
      'Follow-up automation',
      'CRM integration',
      'Lead activity tracking',
    ],
    benefits: [
      {
        title: 'Faster first response',
        description:
          'Common questions are answered immediately while the enquiry is routed to the right person.',
      },
      {
        title: 'Useful context before the call',
        description:
          'Structured questions capture the industry, requirement and urgency so sales conversations start with context.',
      },
      {
        title: 'Follow-ups that do not slip',
        description:
          'Automated reminders and sequences keep next steps visible instead of relying on memory.',
      },
      {
        title: 'One view of lead activity',
        description:
          'Enquiry source, messages and follow-up status can be connected to the CRM your team already uses.',
      },
    ],
    availability: 'service',
    availabilityLabel: 'Implemented for your business',
    ctaLabel: 'Discuss AI Lead Assistant',
    secondaryCtaLabel: 'See automation pricing',
    secondaryCtaHref: '/pricing#automation',
    icon: Bot,
    preview: 'lead-assistant',
    heroGallery: {
      screenshots: [
        {
          src: '/images/products/ai-lead-gen-website.png',
          alt: 'AI Lead Gen landing page with its green robot and sales automation overview',
          width: 2561,
          height: 3791,
          label: 'Landing page',
          fit: 'pan',
        },
        {
          src: '/images/products/ai-lead-gen-signin.png',
          alt: 'AI Lead Gen sign-in page with the welcome back form',
          width: 2561,
          height: 1237,
          label: 'Sign in',
          fit: 'cover',
        },
        {
          src: '/images/products/ai-lead-gen-leads.png',
          alt: 'AI Lead Gen leads workspace with pipeline navigation and lead filters',
          width: 2561,
          height: 1237,
          label: 'Leads workspace',
          fit: 'contain',
        },
      ],
      websiteUrl: 'https://ai-lead-generation-lac.vercel.app/',
      websiteLabel: 'Visit AI Lead Gen website',
    },
    bestFor: [
      'Service businesses with inbound enquiries',
      'Real estate and property teams',
      'Clinics, institutes and high-consideration services',
      'Sales teams using WhatsApp or a CRM',
    ],
    faqs: [
      {
        question: 'Is this a ready-made product I can sign up for?',
        answer:
          'AI Lead Assistant is currently an implementation service. We configure the enquiry capture, approved answers, qualification questions and follow-up rules around your business and existing tools. There is no self-serve signup on this site.',
      },
      {
        question: 'Which channels can it connect to?',
        answer:
          'Website forms and chat are the most common starting points. WhatsApp automation is available through the WhatsApp Business API, subject to Meta approval. Email and CRM integrations are scoped based on the tools you use.',
      },
      {
        question: 'Will the AI answer everything automatically?',
        answer:
          'No. We define approved topics and escalation rules. The assistant handles repetitive questions and qualification, then hands over to a person when the request needs judgement or commercial approval.',
      },
      {
        question: 'Can it use our own content?',
        answer:
          'Yes. We ground answers in the business information, service details and FAQs you approve. The assistant is instructed not to invent prices, guarantees or policies outside that material.',
      },
      {
        question: 'How long does implementation take?',
        answer:
          'A focused website or WhatsApp assistant typically starts with a short discovery, content approval and integration phase. Timelines depend on channel access, approvals and CRM requirements, and are confirmed in writing before work begins.',
      },
    ],
    metaTitle: 'AI Lead Assistant — Lead Capture & Follow-up Automation',
    metaDescription:
      'Capture enquiries, answer common questions, qualify leads and automate follow-ups with Medhavya AI Lead Assistant. Implemented around your CRM and WhatsApp workflow.',
  },
  {
    id: 'document-ai',
    slug: 'document-ai',
    name: 'Medhavya Document AI',
    shortName: 'Document AI',
    category: 'Document Automation',
    description:
      'Automate document processing and extract useful information from business documents.',
    overview:
      'Medhavya Document AI is in development as a product for extracting structured information from recurring business documents. The goal is simple: turn PDFs and scans into reviewable data, instead of manual copy-paste.',
    problem:
      'Invoices, purchase orders, forms and statements arrive in different formats. Teams manually read them, retype key fields and reconcile errors, which is slow and difficult to audit.',
    features: [
      'PDF data extraction',
      'Invoice processing',
      'Document classification',
      'Structured data output',
      'Excel and report generation',
    ],
    benefits: [
      {
        title: 'Less manual data entry',
        description:
          'Recurring documents can be processed into structured fields for a person to review.',
      },
      {
        title: 'More consistent records',
        description:
          'A defined output structure makes it easier to compare documents and catch missing information.',
      },
      {
        title: 'A human review step',
        description:
          'Low-confidence or unusual documents are intended to be flagged rather than silently accepted.',
      },
      {
        title: 'Exports your team already uses',
        description:
          'Structured output can be prepared for spreadsheets, reports or downstream systems by scope.',
      },
    ],
    availability: 'coming-soon',
    availabilityLabel: 'Coming soon · waitlist open',
    ctaLabel: 'Join the Document AI waitlist',
    secondaryCtaLabel: 'Explore document automation',
    secondaryCtaHref: '/ai-automation/document-automation',
    icon: FileText,
    preview: 'document-ai',
    bestFor: [
      'Finance and accounts teams',
      'Distributors processing supplier invoices',
      'Operations teams handling recurring forms',
      'Businesses with high-volume PDF workflows',
    ],
    faqs: [
      {
        question: 'Can I use Document AI today?',
        answer:
          'Not as a self-serve product. Document AI is still in development. You can join the waitlist or ask us to scope a custom document-processing implementation through our automation service.',
      },
      {
        question: 'Which document types are planned?',
        answer:
          'Initial scope is focused on invoices, purchase orders and structured business forms. Support for other document types will depend on testing and is not promised until confirmed.',
      },
      {
        question: 'Will someone check the extracted data?',
        answer:
          'The planned workflow includes confidence signals and a human review step for exceptions. Any automation handles repetitive extraction, not unchecked financial approvals.',
      },
      {
        question: 'Can this connect to our existing software?',
        answer:
          'Integration options depend on the target system’s API, import format or webhook support. That is assessed during scoping before any commitment.',
      },
      {
        question: 'How do I join the waitlist?',
        answer:
          'Request a demo or submit the enquiry form and select Document AI as your interest. We will record your use case and contact you when a suitable pilot is available.',
      },
    ],
    metaTitle: 'Document AI — Document Processing Automation (Coming Soon)',
    metaDescription:
      'Medhavya Document AI is being built to extract structured data from invoices, PDFs and business documents. Join the waitlist or request a custom automation scope.',
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}
