import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'oasis-venetia',
    title: 'Oasis Venetia Heights — Electricity Bill Portal',
    description:
      'Live electricity bill management portal for a 350+ family residential community in Greater Noida. Residents pay bills online via Razorpay, while the admin dashboard handles billing, payments and reports.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Razorpay'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-oasisvenetia-dashboard.png',
    videoUrl: '/videos/11-oasis-venetia-electricity-portal.webm',
    liveUrl: 'https://www.oasisvenetia.in',
    featured: true,
  },
  {
    id: 'stock-erp',
    title: 'Stock Inventory ERP System',
    description:
      'Full-featured stock and inventory ERP with multi-user login, product management, purchase orders, sales tracking, and advanced analytics reports.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-stockerp.jpeg',
    videoUrl: '/videos/07-stock-inventory-erp.webm',
    liveUrl: 'https://ssberp.ssgrouptech.com/login',
    featured: true,
  },
  {
    id: 'ai-lead-generation',
    title: 'AI Lead Generation Platform',
    description:
      'AI-powered lead generation workspace for discovering, capturing, qualifying, and managing sales leads with agent-assisted workflows.',
    techStack: ['Next.js', 'React', 'Node.js', 'AI'],
    category: 'ai',
    imageUrl: '/images/projects/thumb-aileadgen.png',
    liveUrl: 'https://ai-lead-generation-lac.vercel.app/',
    featured: true,
  },
  {
    id: 'trading-platform',
    title: 'Intelligence-Driven Trading Platform',
    description:
      'AI-powered trading platform with real-time market data, analytics dashboard, portfolio tracking, and algorithmic trading signals.',
    techStack: ['Next.js', 'React', 'Node.js', 'Chart.js'],
    category: 'ai',
    imageUrl: '/images/projects/thumb-trading.jpeg',
    videoUrl: '/videos/06-trading-platform.webm',
    liveUrl: 'https://trading-web-bice.vercel.app',
    featured: true,
  },
  {
    id: 'school-erp',
    title: 'EduManage — School ERP System',
    description:
      'Smart school management ERP with student records, attendance, fee collection, exam results, timetable, and teacher management modules.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-schoolerp.jpeg',
    videoUrl: '/videos/09-school-erp.webm',
    liveUrl: 'https://school-erp-red.vercel.app',
  },
  {
    id: 'real-estate-erp',
    title: 'Real Estate CRM System',
    description:
      'Comprehensive real estate CRM for property management teams with lead tracking, site visits, payment schedules, and agent dashboards.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-realestatecrm.png',
    videoUrl: '/videos/10-real-estate-erp.webm',
    liveUrl: 'https://realestate-crm-jocl.vercel.app/',
  },
  {
    id: 'ticketpro',
    title: 'TicketPro — Real Estate Property Management',
    description:
      'Property management ERP with visitor ticketing, vendor management, security roles, site operations dashboard, and multi-role access control.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-ticketpro.png',
    videoUrl: '/videos/15-ticketpro-property-management.webm',
    liveUrl: 'https://ticket-realstate.vercel.app',
  },
  {
    id: 'society-help-desk',
    title: 'Society Help Desk — Resident Ticket Management',
    description:
      'Residential society complaint portal with ticket tracking, SLA enforcement, escalation matrix, auto-assignment rules, and admin reports dashboard.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'erp',
    imageUrl: '/images/projects/thumb-societyhelpdesk.png',
    videoUrl: '/videos/17-society-help-desk.webm',
    liveUrl: 'https://ticket-v3-gilt.vercel.app/admin',
  },
  {
    id: 'pgcip',
    title: 'PGCIP — Personal Growth & Career Intelligence',
    description:
      'Full-stack SaaS platform for personal growth and career development with learning modules, goal tracking, interview preparation, and progress analytics.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'JWT'],
    category: 'saas',
    imageUrl: '/images/projects/thumb-pgcip.png',
    videoUrl: '/videos/13-pgcip-personal-growth.webm',
    liveUrl: 'https://pgcip.vercel.app',
  },
  {
    id: 'lifecor',
    title: 'Lifecor — Life Insurance Platform',
    description:
      'Digital-first life insurance SaaS with instant policy onboarding, distribution partner portal, benefit comparison, and paperless claims — covered in 3 minutes.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'saas',
    imageUrl: '/images/projects/thumb-lifecor.png',
    videoUrl: '/videos/14-lifecor-insurance-platform.webm',
    liveUrl: 'https://lifecor-demo.vercel.app',
  },
  {
    id: 'advocate-tasks',
    title: 'Advocate Task Management',
    description:
      'Legal case and task management system for advocates with client records, hearing dates, document management, and billing tracking.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL'],
    category: 'saas',
    imageUrl: '/images/projects/thumb-advocate.jpeg',
    videoUrl: '/videos/08-advocate-task-management.webm',
    liveUrl: 'https://tm-advocate.vercel.app',
  },
  {
    id: 'sentinelstack',
    title: 'SentinelStack — Cybersecurity Platform',
    description:
      'Cybersecurity SaaS landing platform with threat monitoring dashboard, service tiers, and enterprise security solutions showcase.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'saas',
    imageUrl: '/images/projects/thumb-cybersec.jpeg',
    videoUrl: '/videos/05-sentinelstack-cybersecurity.webm',
    liveUrl: 'https://cybersecurity-mocha.vercel.app',
  },
  {
    id: 'proptechncr',
    title: 'PropTech NCR — Property Portal',
    description:
      'Real estate property portal for Delhi NCR with property listings, project showcases, builder profiles, and a buyer inquiry system.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'web',
    imageUrl: '/images/projects/thumb-proptechncr.jpeg',
    videoUrl: '/videos/03-proptechncr-property-portal.webm',
    liveUrl: 'https://proptechncr.com',
  },
  {
    id: 'oasis-real-estate',
    title: 'Oasis Group — Real Estate Developer',
    description:
      'Premium real estate developer website for Delhi NCR with property listings, project showcases, and lead generation forms.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'web',
    imageUrl: '/images/projects/thumb-oasis.jpeg',
    videoUrl: '/videos/02-oasis-group-real-estate.webm',
    liveUrl: 'https://oasis-group-rosy.vercel.app',
  },
  {
    id: 'ssb-group',
    title: 'SSB Group — Construction & Real Estate',
    description:
      'Corporate website for an NCR construction and real estate group — promoters, engineers, and contractors serving Delhi, Haryana, U.P., and Rajasthan.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'web',
    imageUrl: '/images/projects/thumb-ssbgroup.png',
    videoUrl: '/videos/16-ssb-group-construction.webm',
    liveUrl: 'https://sssbgroups.vercel.app',
  },
  {
    id: 'tensai-institute',
    title: 'Tensai Japanese Language Institute',
    description:
      'Professional website for a Japanese language institute featuring course listings, batch schedules, faculty profiles, and an online inquiry system.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'web',
    imageUrl: '/images/projects/thumb-tensai.jpeg',
    videoUrl: '/videos/01-tensai-japanese-institute.webm',
    liveUrl: 'https://tensai-five.vercel.app',
  },
  {
    id: 'hearthstone',
    title: 'Hearthstone Builders',
    description:
      'Premium new homes builder website with property search, floor plans, virtual tours, and mortgage calculator integration.',
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'web',
    imageUrl: '/images/projects/thumb-realestate.jpeg',
    videoUrl: '/videos/04-hearthstone-builders.webm',
  },
  {
    id: 'cuisinao',
    title: 'Cuisinao — Global Recipe Platform',
    description:
      'Recipe discovery platform with 1,050+ authentic recipes across 244 cuisines, diet and meal filters, favourites, and a CMS-managed content pipeline.',
    techStack: ['React', 'Node.js', 'GraphQL', 'MySQL'],
    category: 'web',
    imageUrl: '/images/projects/thumb-cuisinao.jpeg',
    liveUrl: 'https://cuisinao.com',
  },
  {
    id: 'petaparts',
    title: 'PetaParts — B2B Truck Parts E-commerce',
    description:
      'B2B e-commerce store for truck collision and heavy-duty parts, with a custom Magento 2 theme, product filtering, and a multi-category checkout.',
    techStack: ['Magento 2', 'PHP', 'MySQL', 'jQuery'],
    category: 'web',
    imageUrl: '/images/projects/thumb-petaparts.jpeg',
    liveUrl: 'https://www.petaparts.com',
  },
]
