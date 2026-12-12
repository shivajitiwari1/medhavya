import {
  BarChart3,
  Bot,
  Boxes,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Package,
  ScanLine,
  Settings,
  ShoppingCart,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type PreviewVariant = 'overview' | 'stockflow' | 'lead-assistant' | 'document-ai'

interface ProductPreviewProps {
  variant?: PreviewVariant
  className?: string
  label?: string
}

const shell =
  'product-preview relative overflow-hidden rounded-2xl border border-white/10 bg-[#080c14] shadow-[0_36px_90px_-45px_rgba(0,0,0,0.95)]'

const panel = 'rounded-lg border border-white/[0.07] bg-white/[0.025]'
const tinyLabel =
  'font-mono text-[0.45rem] uppercase tracking-[0.16em] text-slate-400 sm:text-[0.5rem]'
const tinyText = 'text-[0.58rem] leading-relaxed text-slate-300 sm:text-[0.62rem]'

function Chrome({ url, label, className }: { url: string; label: string; className?: string }) {
  return (
    <>
      <div className={cn('flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3 py-2', className)}>
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#FF5F57] sm:size-2" />
          <span className="size-1.5 rounded-full bg-[#FFBD2E] sm:size-2" />
          <span className="size-1.5 rounded-full bg-[#28C840] sm:size-2" />
        </div>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-black/30 px-2.5 py-0.5 font-mono text-[0.45rem] text-slate-400 sm:text-[0.5rem]">
          {url}
        </span>
        <span className="rounded-full border border-brand-orange/25 bg-brand-orange/10 px-1.5 py-0.5 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-orange-300 sm:text-[0.45rem]">
          {label}
        </span>
      </div>
    </>
  )
}

function Sidebar({ active }: { active: 'overview' | 'inventory' | 'leads' | 'documents' }) {
  const items = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'documents', label: 'Documents', icon: FileText },
  ]

  return (
    <aside className="hidden w-[92px] shrink-0 border-r border-white/[0.06] bg-white/[0.015] p-2.5 sm:block">
      <div className="flex items-center gap-1.5 px-1">
        <span className="flex size-5 items-center justify-center rounded-md bg-gradient-to-br from-orange-400 to-orange-600 text-brand-ink">
          <span className="font-display text-[0.6rem] font-bold">M</span>
        </span>
        <span className="truncate font-display text-[0.6rem] font-semibold text-slate-200">
          Medhavya
        </span>
      </div>
      <div className="mt-4 space-y-1">
        {items.map(({ id, label, icon: Icon }) => (
          <div
            key={id}
            className={cn(
              'flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[0.5rem]',
              active === id
                ? 'bg-brand-orange/12 text-orange-300'
                : 'text-slate-400'
            )}
          >
            <Icon size={9} />
            <span className="truncate">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[0.5rem] text-slate-400">
          <Settings size={9} /> Settings
        </div>
      </div>
    </aside>
  )
}

function OverviewPreview() {
  const orderBars = [38, 54, 46, 68, 58, 76, 64]
  return (
    <div className="flex">
      <Sidebar active="overview" />
      <div className="min-w-0 flex-1 p-3 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-sm font-semibold text-slate-100">
              Business overview
            </p>
            <p className="mt-0.5 text-xs text-slate-400 sm:text-[0.62rem]">
              Sample workspace
            </p>
          </div>
          <span className="hidden items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-emerald-400 sm:flex">
            <span className="size-1 rounded-full bg-emerald-400" /> Synced
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[
            { label: 'Products tracked', value: '128', icon: Package, note: 'sample' },
            { label: 'Low-stock items', value: '06', icon: Boxes, note: 'review' },
            { label: 'Open orders', value: '14', icon: ShoppingCart, note: 'sample' },
          ].map(({ label, value, icon: Icon, note }) => (
            <div key={label} className={cn(panel, 'px-2 py-1.5')}>
              <div className="flex items-center justify-between">
                <p className="text-[0.65rem] leading-tight text-slate-300 sm:text-[0.58rem]">{label}</p>
                <Icon size={9} className="hidden shrink-0 text-orange-400 sm:block" aria-hidden="true" />
              </div>
              <p className="mt-1 font-display text-base font-semibold leading-none text-white">
                {value}
              </p>
              <p className="mt-0.5 hidden font-mono text-[0.5rem] uppercase tracking-wider text-slate-400 sm:block">
                {note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-2 grid gap-1.5 sm:grid-cols-[1.15fr_0.85fr]">
          <div className={cn(panel, 'p-2')}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-200">Sales activity</p>
              <span className="rounded-full bg-orange-400/10 px-1.5 py-0.5 text-[0.65rem] text-orange-300">
                Orders
              </span>
            </div>
            <div className="mt-2 flex h-14 items-end gap-1.5 sm:h-16" role="img" aria-label="Sample order volume across seven days">
              {orderBars.map((height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-sm bg-gradient-to-t from-orange-600/80 to-orange-400/90"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1.5 text-center font-mono text-[0.65rem] text-slate-300" aria-hidden="true">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <span key={`${day}-${index}`}>{day}</span>
              ))}
            </div>
          </div>

          <div className={cn(panel, 'hidden p-2 sm:block')}>
            <div className="flex items-center justify-between">
              <p className={tinyLabel}>AI automation</p>
              <Bot size={10} className="text-orange-400" />
            </div>
            <div className="mt-1.5 space-y-1.5">
              {[
                { icon: MessageCircleLike, text: 'Drafted 4 follow-ups', tone: 'text-emerald-400' },
                { icon: FileText, text: 'Sorted 12 documents', tone: 'text-sky-400' },
                { icon: Workflow, text: '2 handovers to team', tone: 'text-orange-300' },
              ].map(({ icon: Icon, text, tone }) => (
                <div key={text} className="flex items-center gap-1.5">
                  <span className={cn('flex size-4 items-center justify-center rounded bg-white/[0.04]', tone)}>
                    <Icon size={8} />
                  </span>
                  <span className="truncate text-[0.5rem] text-slate-400">{text}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 rounded-md border border-orange-400/15 bg-orange-400/[0.06] px-1.5 py-1">
              <p className="flex items-center gap-1 font-mono text-[0.38rem] uppercase tracking-wider text-orange-300">
                <Sparkles size={7} /> Review queue
              </p>
              <p className="mt-0.5 text-[0.46rem] text-slate-400">
                3 items need a human decision
              </p>
            </div>
          </div>
        </div>

        <div className={cn(panel, 'mt-2 hidden overflow-hidden sm:block')}>
          <div className="grid grid-cols-[1.4fr_0.7fr_0.7fr_0.6fr] border-b border-white/[0.05] px-2 py-1 font-mono text-[0.4rem] uppercase tracking-wider text-slate-400">
            <span>Product</span><span>Stock</span><span>Status</span><span>Trend</span>
          </div>
          {[
            { name: 'Sample product A', sku: 'SKU-1042', stock: '84', status: 'Healthy' },
            { name: 'Sample product B', sku: 'SKU-1088', stock: '19', status: 'Reorder' },
          ].map((row) => (
            <div key={row.sku} className="grid grid-cols-[1.4fr_0.7fr_0.7fr_0.6fr] items-center border-b border-white/[0.04] px-2 py-1 last:border-0">
              <div className="min-w-0">
                <p className="truncate text-[0.48rem] text-slate-300">{row.name}</p>
                <p className="font-mono text-[0.36rem] text-slate-400">{row.sku}</p>
              </div>
              <span className="text-[0.46rem] text-slate-400">{row.stock}</span>
              <span className={cn('w-fit rounded-full px-1 py-0.5 text-[0.38rem]', row.status === 'Healthy' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-orange-400/10 text-orange-300')}>
                {row.status}
              </span>
              <span className="text-[0.4rem] text-slate-400">—</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MessageCircleLike({ size = 9 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  )
}

function StockFlowPreview() {
  return (
    <div className="flex">
      <Sidebar active="inventory" />
      <div className="min-w-0 flex-1 p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-[0.78rem] font-semibold text-slate-100 sm:text-sm">
              Inventory workspace
            </p>
            <p className="mt-0.5 text-[0.48rem] text-slate-400">Sample data · not a live account</p>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.035] px-2 py-1 font-mono text-[0.42rem] text-slate-400">
            + Add product
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[
            { label: 'Total SKUs', value: '128' },
            { label: 'Low stock', value: '06' },
            { label: 'Pending POs', value: '04' },
          ].map((item) => (
            <div key={item.label} className={cn(panel, 'px-2 py-1.5')}>
              <p className={tinyLabel}>{item.label}</p>
              <p className="mt-0.5 font-display text-sm font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>

        <div className={cn(panel, 'mt-2 overflow-hidden')}>
          <div className="flex items-center justify-between border-b border-white/[0.06] px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <Boxes size={10} className="text-orange-400" />
              <span className="text-[0.52rem] font-medium text-slate-300">Products</span>
            </div>
            <span className="font-mono text-[0.38rem] uppercase tracking-wider text-slate-400">
              Stock on hand
            </span>
          </div>
          <div className="grid grid-cols-[1.5fr_0.7fr_0.75fr_0.65fr] border-b border-white/[0.04] px-2 py-1 font-mono text-[0.38rem] uppercase tracking-wider text-slate-400">
            <span>Product</span><span>Category</span><span>Stock</span><span>Status</span>
          </div>
          {[
            { name: 'Sample product A', cat: 'Category 1', stock: '84', status: 'Healthy' },
            { name: 'Sample product B', cat: 'Category 2', stock: '19', status: 'Reorder' },
            { name: 'Sample product C', cat: 'Category 1', stock: '42', status: 'Healthy' },
            { name: 'Sample product D', cat: 'Category 3', stock: '07', status: 'Low stock' },
          ].map((row) => (
            <div key={row.name} className="grid grid-cols-[1.5fr_0.7fr_0.75fr_0.65fr] items-center border-b border-white/[0.04] px-2 py-1.5 last:border-0">
              <div className="min-w-0">
                <p className="truncate text-[0.48rem] text-slate-300">{row.name}</p>
                <p className="font-mono text-[0.35rem] text-slate-400">Auto-generated sample</p>
              </div>
              <span className="truncate text-[0.44rem] text-slate-400">{row.cat}</span>
              <span className="font-mono text-[0.46rem] text-slate-300">{row.stock}</span>
              <span className={cn('w-fit rounded-full px-1.5 py-0.5 text-[0.36rem]', row.status === 'Healthy' ? 'bg-emerald-400/10 text-emerald-400' : row.status === 'Reorder' ? 'bg-orange-400/10 text-orange-300' : 'bg-red-400/10 text-red-300')}>
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <div className={cn(panel, 'p-2')}>
            <div className="flex items-center justify-between">
              <p className={tinyLabel}>Stock movement</p>
              <BarChart3 size={9} className="text-orange-400" />
            </div>
            <div className="mt-2 flex h-9 items-end gap-1">
              {[44, 65, 52, 78, 60, 70, 84].map((height, index) => (
                <div key={index} className="flex-1 rounded-sm bg-gradient-to-t from-sky-700/60 to-sky-400/80" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
          <div className={cn(panel, 'p-2')}>
            <p className={tinyLabel}>Reorder attention</p>
            <div className="mt-1.5 space-y-1">
              {['Sample product B', 'Sample product D'].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-orange-400" />
                  <span className="truncate text-[0.45rem] text-slate-400">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadAssistantPreview() {
  const columns = [
    { title: 'New', count: '04', items: ['Website enquiry · retail', 'WhatsApp enquiry · services'] },
    { title: 'Qualified', count: '03', items: ['Demo requested · distribution', 'Requirement captured · real estate'] },
    { title: 'Follow-up', count: '02', items: ['Reminder scheduled · tomorrow', 'Owner assigned · sales'] },
  ]
  return (
    <div className="flex">
      <Sidebar active="leads" />
      <div className="min-w-0 flex-1 p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-[0.78rem] font-semibold text-slate-100 sm:text-sm">
              Lead workspace
            </p>
            <p className="mt-0.5 text-[0.48rem] text-slate-400">Product preview · sample pipeline</p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[0.42rem] uppercase tracking-wider text-emerald-400">
            <Bot size={7} /> AI active
          </span>
        </div>

        <div className="mt-2.5 grid gap-1.5 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title} className={cn(panel, 'p-1.5')}>
              <div className="flex items-center justify-between px-1">
                <p className="font-mono text-[0.44rem] uppercase tracking-wider text-slate-400">{column.title}</p>
                <span className="font-mono text-[0.4rem] text-slate-400">{column.count}</span>
              </div>
              <div className="mt-1.5 space-y-1.5">
                {column.items.map((item) => (
                  <div key={item} className="rounded-md border border-white/[0.06] bg-[#0b111c] p-1.5">
                    <p className="line-clamp-2 text-[0.46rem] leading-snug text-slate-300">{item}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="font-mono text-[0.34rem] uppercase tracking-wider text-slate-400">AI sorted</span>
                      <span className="size-1 rounded-full bg-orange-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 grid gap-1.5 sm:grid-cols-[1.1fr_0.9fr]">
          <div className={cn(panel, 'p-2')}>
            <div className="flex items-center gap-1.5">
              <span className="flex size-4 items-center justify-center rounded bg-gradient-to-br from-orange-400 to-orange-600 text-white">
                <Sparkles size={8} />
              </span>
              <p className={tinyLabel}>AI summary · sample</p>
            </div>
            <p className={cn(tinyText, 'mt-1.5')}>
              Enquiry asks about multi-branch stock visibility. Budget and timeline not
              yet confirmed. Suggested next step: book a 20-minute discovery call.
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {['Industry captured', 'Consent recorded', 'Owner assigned'].map((tag) => (
                <span key={tag} className="rounded-full border border-white/[0.07] px-1.5 py-0.5 text-[0.36rem] text-slate-400">{tag}</span>
              ))}
            </div>
          </div>
          <div className={cn(panel, 'p-2')}>
            <p className={tinyLabel}>Follow-up queue</p>
            <div className="mt-1.5 space-y-1.5">
              {[
                { label: 'Send approved overview', time: 'Today' },
                { label: 'Demo reminder', time: 'Tomorrow' },
                { label: 'Human review', time: 'Required' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2">
                  <span className="truncate text-[0.46rem] text-slate-400">{item.label}</span>
                  <span className="font-mono text-[0.36rem] uppercase text-slate-400">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DocumentPreview() {
  return (
    <div className="flex">
      <Sidebar active="documents" />
      <div className="min-w-0 flex-1 p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-[0.78rem] font-semibold text-slate-100 sm:text-sm">
              Document review
            </p>
            <p className="mt-0.5 text-[0.48rem] text-slate-400">Concept preview · sample document</p>
          </div>
          <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 font-mono text-[0.42rem] uppercase tracking-wider text-sky-300">
            In development
          </span>
        </div>

        <div className="mt-2.5 grid gap-1.5 sm:grid-cols-[0.9fr_1.1fr]">
          <div className={cn(panel, 'p-2')}>
            <div className="flex items-center justify-between">
              <p className={tinyLabel}>Source document</p>
              <ScanLine size={9} className="text-orange-400" />
            </div>
            <div className="mt-1.5 rounded-md border border-white/[0.06] bg-white p-2 text-slate-800">
              <p className="font-mono text-[0.34rem] uppercase tracking-wider text-slate-600">Sample invoice</p>
              <p className="mt-1 font-display text-[0.5rem] font-bold">Supplier name</p>
              <div className="mt-2 space-y-1">
                <div className="h-1 w-3/4 rounded bg-slate-200" />
                <div className="h-1 w-1/2 rounded bg-slate-200" />
                <div className="h-1 w-2/3 rounded bg-slate-200" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1 border-t border-slate-200 pt-1.5">
                {['Item', 'Qty', 'Rate'].map((label) => (
                  <span key={label} className="font-mono text-[0.32rem] uppercase text-slate-600">{label}</span>
                ))}
              </div>
              <div className="mt-1 space-y-1">
                {[1, 2, 3].map((row) => (
                  <div key={row} className="grid grid-cols-3 gap-1">
                    <div className="h-1 rounded bg-slate-200" />
                    <div className="h-1 rounded bg-slate-200" />
                    <div className="h-1 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={cn(panel, 'p-2')}>
            <div className="flex items-center justify-between">
              <p className={tinyLabel}>Structured output</p>
              <span className="flex items-center gap-1 text-[0.38rem] text-emerald-400">
                <CheckCircle2 size={7} /> 94% confidence
              </span>
            </div>
            <div className="mt-1.5 space-y-1.5">
              {[
                { field: 'Document type', value: 'Invoice' },
                { field: 'Document number', value: 'SAMPLE-1042' },
                { field: 'Date', value: '—' },
                { field: 'Vendor', value: 'Sample supplier' },
                { field: 'Amount', value: 'Requires review' },
              ].map((row) => (
                <div key={row.field} className="flex items-center justify-between gap-2 border-b border-white/[0.05] pb-1 last:border-0">
                  <span className="text-[0.44rem] text-slate-400">{row.field}</span>
                  <span className="truncate font-mono text-[0.4rem] text-slate-300">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 rounded-md border border-orange-400/15 bg-orange-400/[0.06] p-1.5">
              <p className="flex items-center gap-1 font-mono text-[0.38rem] uppercase tracking-wider text-orange-300">
                <ClipboardCheck size={7} /> Human review
              </p>
              <p className="mt-0.5 text-[0.44rem] text-slate-400">
                Low-confidence fields are flagged before export.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            { label: 'Queued', value: '08', icon: FileText },
            { label: 'Extracted', value: '31', icon: Check },
            { label: 'Needs review', value: '03', icon: ClipboardCheck },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className={cn(panel, 'flex items-center gap-1.5 px-2 py-1.5')}>
              <Icon size={9} className="text-orange-400" />
              <div>
                <p className="font-mono text-[0.36rem] uppercase tracking-wider text-slate-400">{label}</p>
                <p className="font-display text-[0.6rem] font-semibold text-slate-200">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProductPreview({
  variant = 'overview',
  className,
  label,
}: ProductPreviewProps) {
  const chrome = {
    overview: { url: 'app.medhavya.com/overview', label: 'Sample' },
    stockflow: { url: 'app.medhavya.com/stockflow', label: 'Preview' },
    'lead-assistant': { url: 'app.medhavya.com/leads', label: 'Preview' },
    'document-ai': { url: 'app.medhavya.com/documents', label: 'Concept' },
  }[variant]

  return (
    <figure className={cn(shell, className)} aria-label={label ?? 'Medhavya product dashboard preview'}>
      <Chrome url={chrome.url} label={chrome.label} className={variant === 'overview' ? 'hidden sm:flex' : undefined} />
      {variant === 'overview' && <OverviewPreview />}
      {variant === 'stockflow' && <StockFlowPreview />}
      {variant === 'lead-assistant' && <LeadAssistantPreview />}
      {variant === 'document-ai' && <DocumentPreview />}
      <figcaption className={cn('border-t border-white/[0.06] bg-white/[0.015] px-3 py-1.5 font-mono uppercase tracking-[0.14em] text-slate-400', variant === 'overview' ? 'text-[0.6rem] sm:text-[0.5rem]' : 'text-[0.4rem]')}>
        Product preview · sample data · not a live account
      </figcaption>
    </figure>
  )
}
