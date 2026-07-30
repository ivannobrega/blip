import { useState } from 'react'
import { Sparkles, MessageCircle } from 'lucide-react'
import { ChatAgenteDrawer } from './ChatAgenteDrawer'

export function InsightCard({ texto }: { texto: string }) {
  const [chatAberto, setChatAberto] = useState(false)

  return (
    <div className="shadow-card flex items-start gap-4 rounded-card border border-border bg-surface p-6">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary">
        <Sparkles size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-text">Insights da operação</p>
        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{texto}</p>
        <button
          onClick={() => setChatAberto(true)}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <MessageCircle size={14} />
          Conversar sobre isso
        </button>
      </div>

      <ChatAgenteDrawer open={chatAberto} onClose={() => setChatAberto(false)} />
    </div>
  )
}
