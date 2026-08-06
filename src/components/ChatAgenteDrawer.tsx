import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { Drawer } from './Drawer'
import { mensagemAbertura, responderAgente } from '../lib/agente'

type Mensagem = { autor: 'agente' | 'usuario'; texto: string }

export function ChatAgenteDrawer({
  open,
  onClose,
  mensagemInicial,
}: {
  open: boolean
  onClose: () => void
  mensagemInicial?: string
}) {
  const [mensagens, setMensagens] = useState<Mensagem[]>([
    { autor: 'agente', texto: mensagemInicial ?? mensagemAbertura() },
  ])
  const [input, setInput] = useState('')

  function enviar() {
    const pergunta = input.trim()
    if (!pergunta) return
    const resposta = responderAgente(pergunta)
    setMensagens((prev) => [...prev, { autor: 'usuario', texto: pergunta }, { autor: 'agente', texto: resposta }])
    setInput('')
  }

  return (
    <Drawer open={open} onClose={onClose} title="Agente Blip" subtitle="Respostas geradas a partir dos dados do período">
      <div className="flex flex-col gap-3">
        {mensagens.map((m, i) => (
          <div key={i} className={`flex ${m.autor === 'usuario' ? 'justify-end' : 'justify-start'}`}>
            {m.autor === 'agente' && (
              <div className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary">
                <Sparkles size={14} />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.autor === 'usuario' ? 'bg-primary text-white' : 'bg-background text-text'
              }`}
            >
              {m.texto}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 -mx-5 -mb-5 mt-4 flex gap-2 border-t border-border bg-surface p-5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && enviar()}
          placeholder="Pergunte sobre inelegibilidade, convênios, regionais..."
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-tint"
        />
        <button
          onClick={enviar}
          aria-label="Enviar"
          className="flex items-center justify-center rounded-lg bg-primary px-3 text-white hover:bg-primary-hover"
        >
          <Send size={16} />
        </button>
      </div>
    </Drawer>
  )
}
