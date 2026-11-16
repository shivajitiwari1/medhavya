import { Bot, FileText, MessageCircle, Workflow } from 'lucide-react'
import type { AutomationService } from '@/types'

export const automationServices: AutomationService[] = [
  {
    id: 'whatsapp-automation',
    slug: 'whatsapp-automation',
    name: 'WhatsApp Business Automation',
    shortName: 'WhatsApp Automation',
    category: 'Conversational automation',
    description:
      'Respond to WhatsApp enquiries instantly, qualify the request and hand over to your team with context.',
    problem:
      'Customer messages arrive throughout the day. Replies wait until someone is free, basic questions are repeated, and promising enquiries can be buried under routine chats.',
    solution:
      'We connect an approved WhatsApp Business number to a controlled AI assistant. It answers from your approved business information, collects the details your team needs, and routes complex or commercial conversations to a person.',
    benefits: [
      'Instant acknowledgement of new enquiries',
      'Consistent answers to common questions',
      'Structured lead details before handover',
      'Fewer missed or forgotten conversations',
      'Human handover for sensitive requests',
    ],
    includes: [
      'WhatsApp Business API setup guidance',
      'Approved FAQ and response content',
      'Qualification questions and lead fields',
      'Human handover and escalation rules',
      'Enquiry notification to your team',
      'Testing and launch support',
    ],
    icon: MessageCircle,
    bestFor: [
      'Retail and service businesses receiving WhatsApp enquiries',
      'Real estate teams qualifying site-visit requests',
      'Clinics, institutes and appointment-led businesses',
      'Sales teams that already work in WhatsApp',
    ],
    faqs: [
      {
        question: 'Does Medhavya provide the WhatsApp Business number?',
        answer:
          'We help you connect an eligible WhatsApp Business number through the official WhatsApp Business API process. The number and Meta business account remain under your control. Approval and provider fees are handled separately.',
      },
      {
        question: 'Can the assistant answer any question?',
        answer:
          'No. It is limited to approved business information, services and FAQs. We define escalation rules so pricing exceptions, complaints and complex requirements go to a person.',
      },
      {
        question: 'Will it sound like a generic bot?',
        answer:
          'We write and test the conversation around your business tone, common customer language and actual enquiry flow. The goal is useful, concise responses, not a wall of automated text.',
      },
      {
        question: 'What happens if the AI is unsure?',
        answer:
          'It should say it needs a teammate, capture the context already provided and notify your team. We do not position uncertain answers as facts.',
      },
      {
        question: 'What does implementation cost?',
        answer:
          'Setup starts at ₹10,000. Monthly support starts at ₹3,500. WhatsApp Business API, message and AI usage charges are separate and depend on the provider and volume. Final scope is confirmed in writing.',
      },
    ],
    metaTitle: 'WhatsApp Business Automation for Lead Capture & Support',
    metaDescription:
      'Automate WhatsApp enquiries with approved AI answers, lead qualification, team notifications and human handover. Implementation for growing businesses.',
  },
  {
    id: 'website-assistant',
    slug: 'website-assistant',
    name: 'AI Website Assistant',
    shortName: 'Website Assistant',
    category: 'Website automation',
    description:
      'Give website visitors instant answers, guide them to the right product and capture useful enquiries.',
    problem:
      'Visitors leave when they cannot find a quick answer. Contact forms ask for everything at once, and the team cannot tell which enquiries are relevant until a manual conversation begins.',
    solution:
      'We add an AI assistant trained on approved website content. It explains products and services, answers common questions, captures the visitor’s requirement and passes the context to your team or CRM.',
    benefits: [
      'Answers while your team is offline',
      'Fewer repetitive pre-sales questions',
      'Guided product and service discovery',
      'Better-qualified enquiry submissions',
      'Clear escalation to a human',
    ],
    includes: [
      'Assistant design and approved knowledge base',
      'Website chat interface or embedded widget',
      'Lead capture fields and consent copy',
      'CRM or email handover by scope',
      'Guardrails for prices, claims and sensitive topics',
      'Testing, launch and support handover',
    ],
    icon: Bot,
    bestFor: [
      'B2B websites with considered purchases',
      'SaaS and software product sites',
      'Professional service firms',
      'Businesses receiving repetitive website questions',
    ],
    faqs: [
      {
        question: 'Can the assistant use our existing website content?',
        answer:
          'Yes, we can start from approved pages, service details and FAQs. We do not let it invent product capabilities, prices or policies that are outside the approved source material.',
      },
      {
        question: 'Will it replace our contact form?',
        answer:
          'Not necessarily. It can work alongside your form or replace part of the enquiry flow. We recommend keeping a clear human contact route and privacy consent.',
      },
      {
        question: 'How are leads delivered to our team?',
        answer:
          'Email notification is the default. CRM, webhook or other storage integrations are scoped based on your systems. Delivery is tested before launch.',
      },
      {
        question: 'Can it support more than one language?',
        answer:
          'A second language can be added when the approved content and testing are included in scope. We do not claim fluent support for languages that have not been reviewed.',
      },
      {
        question: 'What does implementation cost?',
        answer:
          'Setup starts at ₹7,500. Monthly support starts at ₹2,500. AI model and third-party platform charges are separate. Final scope depends on content, integrations and expected volume.',
      },
    ],
    metaTitle: 'AI Website Assistant — Answer Questions & Capture Leads',
    metaDescription:
      'Add a controlled AI website assistant that answers approved questions, guides visitors and captures better-qualified business enquiries.',
  },
  {
    id: 'lead-follow-up',
    slug: 'lead-follow-up',
    name: 'Lead Follow-up Automation',
    shortName: 'Follow-up Automation',
    category: 'Sales operations',
    description:
      'Turn new enquiries into a consistent follow-up process with reminders, tasks and CRM updates.',
    problem:
      'A lead goes quiet after the first reply. Follow-up depends on the salesperson remembering, lead status is unclear, and managers cannot see where opportunities stall.',
    solution:
      'We map your sales stages and automate the repetitive parts: acknowledgement, scheduled follow-ups, reminders, task creation and status updates — with human control over the message and the deal.',
    benefits: [
      'Every enquiry gets a next step',
      'Less manual copy-paste between tools',
      'Clear ownership and lead status',
      'Fewer opportunities lost to silence',
      'Visible follow-up activity for managers',
    ],
    includes: [
      'Lead stage and follow-up mapping',
      'Automated acknowledgement and sequences',
      'Task and reminder creation',
      'CRM or spreadsheet status updates',
      'Notification and escalation rules',
      'Testing and documentation',
    ],
    icon: Workflow,
    bestFor: [
      'Small sales teams without a sales operations function',
      'Businesses managing leads in spreadsheets',
      'Real estate, education and service sales',
      'Teams that need accountability without extra admin',
    ],
    faqs: [
      {
        question: 'Which CRM can you integrate with?',
        answer:
          'It depends on the CRM’s API or webhook support. We assess the specific tool during discovery. If direct integration is not practical, we may propose a controlled intermediate workflow or a custom module.',
      },
      {
        question: 'Will messages be sent automatically?',
        answer:
          'Only where you approve the channel, copy and timing. We can start with internal reminders and suggested drafts, then automate specific follow-ups once they have been tested.',
      },
      {
        question: 'Can we keep our salespeople in control?',
        answer:
          'Yes. The automation handles reminders, tracking and repetitive steps. A person still owns conversations, pricing and commercial commitments.',
      },
      {
        question: 'How do you measure whether it works?',
        answer:
          'We define process measures before launch, such as whether every new lead has an owner and a next action. We do not promise revenue uplift or conversion figures.',
      },
      {
        question: 'What does implementation cost?',
        answer:
          'Setup starts at ₹10,000. Monthly support starts at ₹3,000. Email, WhatsApp, SMS, CRM and other provider charges are separate. Scope is confirmed after mapping your process.',
      },
    ],
    metaTitle: 'Lead Follow-up Automation for Small Sales Teams',
    metaDescription:
      'Build consistent lead follow-up with automated acknowledgements, reminders, tasks and CRM updates — with human control at every commercial step.',
  },
  {
    id: 'document-automation',
    slug: 'document-automation',
    name: 'Document Processing Automation',
    shortName: 'Document Automation',
    category: 'Document operations',
    description:
      'Extract structured information from business documents and route it into a reviewable workflow.',
    problem:
      'Invoices, purchase orders and forms arrive in inconsistent formats. Staff retype fields, errors are hard to trace, and month-end processing becomes a manual backlog.',
    solution:
      'We build a document workflow around your actual forms: capture, classify, extract, review exceptions and export. Where extraction confidence is low, the document is flagged for a person instead of silently accepted.',
    benefits: [
      'Less repetitive data entry',
      'A consistent output structure',
      'Reviewable exceptions',
      'Faster access to document data',
      'An audit trail for processed files',
    ],
    includes: [
      'Sample document and field discovery',
      'Extraction rules and output schema',
      'Human review interface by scope',
      'Export to spreadsheet or existing system',
      'Exception and failure handling',
      'Testing with representative documents',
    ],
    icon: FileText,
    bestFor: [
      'Accounts and finance teams',
      'Distributors processing supplier documents',
      'Operations teams with recurring forms',
      'Businesses with a clear, repetitive document type',
    ],
    faqs: [
      {
        question: 'Can you process any PDF?',
        answer:
          'No. Accuracy depends on document consistency, scan quality and available samples. We test representative documents before making a scope commitment and will say when automation is not the right fit.',
      },
      {
        question: 'Is a human review included?',
        answer:
          'A review step is recommended for financial and exception cases. The implementation can include a queue for low-confidence or unusual documents by scope.',
      },
      {
        question: 'Where is the extracted data stored?',
        answer:
          'Storage depends on your requirements and existing systems. We can export to a spreadsheet or connect to a database/system with the appropriate access controls. Data handling is agreed in writing.',
      },
      {
        question: 'Does this replace Medhavya Document AI?',
        answer:
          'Document AI is the product in development. The automation service is a custom implementation for businesses that need a specific workflow now. Both should be evaluated against your document volume and requirements.',
      },
      {
        question: 'What does implementation cost?',
        answer:
          'Setup starts at ₹15,000. Monthly support starts at ₹4,500. OCR, AI usage, storage and other provider charges are separate and depend on volume. Final pricing follows a document sample review.',
      },
    ],
    metaTitle: 'Document Processing Automation — Invoice & PDF Extraction',
    metaDescription:
      'Automate repetitive document processing with structured extraction, exception review and exports into your existing workflow. Scoped from real document samples.',
  },
]

export function getAutomationService(slug: string) {
  return automationServices.find((service) => service.slug === slug)
}

export const automationPricingMap = new Map(
  automationServices.map((service) => [service.slug, service])
)
