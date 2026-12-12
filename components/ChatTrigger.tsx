import { Bot } from 'lucide-react'

export default function ChatTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <button id="medha-launcher" type="button" aria-label="Ask Medha" aria-haspopup="dialog" onClick={onOpen}
      className="fixed bottom-5 right-5 z-[60] hidden items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] p-1.5 pr-4 text-sm font-semibold text-[var(--text-primary)] shadow-xl transition-colors hover:border-brand-orange/50 lg:inline-flex">
      <span className="flex size-10 items-center justify-center rounded-full bg-brand-orange text-[#210d04]">
        <Bot size={19} aria-hidden="true" />
      </span>
      <span>Ask Medha</span>
    </button>
  )
}
