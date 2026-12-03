import { Bot } from 'lucide-react'

export default function ChatTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <button id="medha-launcher" type="button" aria-label="Ask Medha" aria-haspopup="dialog" onClick={onOpen}
      className="fixed bottom-5 right-4 z-[60] inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] p-1.5 text-sm font-semibold text-[var(--text-primary)] shadow-xl transition-colors hover:border-brand-orange/50 sm:right-5 sm:pr-4">
      <span className="flex size-10 items-center justify-center rounded-full bg-brand-orange text-[#210d04]">
        <Bot size={19} aria-hidden="true" />
      </span>
      <span className="hidden sm:block">Ask Medha</span>
    </button>
  )
}
