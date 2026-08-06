import { useState } from 'react'
import { Sparkles, MessageCircle } from 'lucide-react'
import { ChatAgenteDrawer } from './ChatAgenteDrawer'

export function ChartInsight({ label = 'Insight', texto }: { label?: string; texto: string }) {
  const [chatAberto, setChatAberto] = useState(false)

  return (
    <div className="mt-5 flex items-start gap-2 text-sm text-text-muted">
      <Sparkles size={16} className="mt-0.5 shrink-0 text-primary" />
      <div>
        <p>
          <span className="font-medium text-text">{label}: </span>
          {texto}
        </p>
        <button
          onClick={() => setChatAberto(true)}
          className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          <MessageCircle size={12} />
          Conversar sobre isso
        </button>
      </div>

      <ChatAgenteDrawer open={chatAberto} onClose={() => setChatAberto(false)} mensagemInicial={`Oi! ${texto} Quer que eu detalhe?`} />
    </div>
  )
}
