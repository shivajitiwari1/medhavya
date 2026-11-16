import {
  Building2,
  Factory,
  GraduationCap,
  Home,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import type { IndustrySolution } from '@/types'

export const industrySolutions: IndustrySolution[] = [
  {
    id: 'retail-wholesale',
    slug: 'retail-wholesale',
    name: 'Retail & Wholesale',
    shortName: 'Retail & Wholesale',
    description:
      'Bring products, stock, purchasing and sales into a workflow your team can actually follow.',
    problems: [
      'Stock quantities differ between the shop, warehouse and spreadsheet.',
      'Low-stock items are noticed only after a customer asks.',
      'Purchase and sales records are split across files and messages.',
    ],
    howWeHelp: [
      'Configure StockFlow around your product categories and stock locations.',
      'Connect enquiry capture and follow-up for wholesale customers.',
      'Build reports for stock movement, purchasing and sales by role.',
    ],
    relevantProducts: ['Medhavya StockFlow', 'Lead Follow-up Automation'],
    availability: 'early-access',
    availabilityLabel: 'StockFlow early access',
    icon: ShoppingBag,
  },
  {
    id: 'distribution',
    slug: 'distribution',
    name: 'Distribution Businesses',
    shortName: 'Distribution',
    description:
      'Improve visibility across suppliers, stock, orders and the follow-ups that keep accounts moving.',
    problems: [
      'Supplier and customer records are fragmented.',
      'Order status requires phone calls between teams.',
      'Repeat orders and follow-ups depend on individual memory.',
    ],
    howWeHelp: [
      'Map the purchase-to-sale workflow before choosing modules.',
      'Scope inventory, supplier and order visibility around your operation.',
      'Automate reminders and internal notifications where they reduce delay.',
    ],
    relevantProducts: ['StockFlow (early access)', 'Custom ERP', 'Lead Follow-up Automation'],
    availability: 'custom',
    availabilityLabel: 'Custom solution',
    icon: Truck,
  },
  {
    id: 'small-manufacturing',
    slug: 'small-manufacturing',
    name: 'Small Manufacturing',
    shortName: 'Manufacturing',
    description:
      'Track materials, production records and purchase requirements without forcing a large ERP on a small team.',
    problems: [
      'Raw material and finished stock are tracked in separate sheets.',
      'Production status is not visible to sales or owners.',
      'Purchase planning depends on a few experienced people.',
    ],
    howWeHelp: [
      'Start with the material and production records you actually maintain.',
      'Build a focused custom ERP or inventory workflow around those records.',
      'Add role-based dashboards and exception alerts before adding complexity.',
    ],
    relevantProducts: ['Custom ERP', 'StockFlow (early access)'],
    availability: 'custom',
    availabilityLabel: 'Custom solution',
    icon: Factory,
  },
  {
    id: 'real-estate',
    slug: 'real-estate',
    name: 'Real Estate',
    shortName: 'Real Estate',
    description:
      'Manage enquiries, site visits, inventory and project records with a system shaped around your sales process.',
    problems: [
      'Enquiries arrive through portals, WhatsApp, calls and walk-ins.',
      'Site-visit follow-ups are missed or duplicated.',
      'Inventory and payment schedules sit in different places.',
    ],
    howWeHelp: [
      'Build a lead pipeline with source, stage, owner and next action.',
      'Add WhatsApp or website enquiry capture with human handover.',
      'Scope custom ERP modules for inventory, bookings and reports.',
    ],
    relevantProducts: ['AI Lead Assistant', 'WhatsApp Automation', 'Custom Real Estate ERP'],
    availability: 'custom',
    availabilityLabel: 'Custom solution',
    icon: Building2,
  },
  {
    id: 'schools-daycare',
    slug: 'schools-daycare',
    name: 'Schools & Daycare',
    shortName: 'Schools & Daycare',
    description:
      'Organise admissions, student records, attendance, fees and parent communication without disconnected tools.',
    problems: [
      'Admission enquiries and follow-ups live in personal chats.',
      'Attendance, fees and student records are handled in separate files.',
      'Parents cannot get consistent answers without calling the office.',
    ],
    howWeHelp: [
      'Map the admission and parent enquiry journey.',
      'Scope custom school or daycare modules for records, attendance and fees.',
      'Add an approved website assistant for repetitive admission questions.',
    ],
    relevantProducts: ['AI Website Assistant', 'Custom School ERP'],
    availability: 'custom',
    availabilityLabel: 'Custom solution',
    icon: GraduationCap,
  },
  {
    id: 'residential-societies',
    slug: 'residential-societies',
    name: 'Residential Societies',
    shortName: 'Residential Societies',
    description:
      'Give residents and committee teams clearer ways to handle billing, complaints and day-to-day operations.',
    problems: [
      'Maintenance bills and payment records are difficult to track.',
      'Complaints move through calls and WhatsApp without ownership.',
      'Committees need reports that residents can trust.',
    ],
    howWeHelp: [
      'Scope billing or maintenance portals around the society’s rules.',
      'Build complaint workflows with assignment, status and escalation.',
      'Use automated notifications for reminders and status updates.',
    ],
    relevantProducts: ['Custom billing portal', 'Society help desk', 'WhatsApp Automation'],
    availability: 'custom',
    availabilityLabel: 'Custom solution · delivered projects',
    icon: Home,
  },
]

export function getIndustrySolution(slug: string) {
  return industrySolutions.find((solution) => solution.slug === slug)
}
