import { useState } from 'react'
import { Eye } from 'lucide-react'
import { SectionCard } from '../components/SectionCard'
import { StatCard } from '../components/StatCard'
import { DataTable } from '../components/DataTable'
import { Badge } from '../components/Badge'
import { Drawer } from '../components/Drawer'
import * as d from '../data/atendimento'

const statusVariant = (status: string): 'primary' | 'neutral' => (status === 'Em atendimento' ? 'primary' : 'neutral')

const desfechoVariant = (desfecho: string) =>
  desfecho === 'Convertido' ? 'primary' : desfecho === 'Bloqueado' ? 'danger' : ('neutral' as const)

type Selecionado = { protocolo: string; convenio?: string; etapa?: string; desfecho?: string }

function VerConversaButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
    >
      <Eye size={14} />
      Ver conversa
    </button>
  )
}

export function Atendimento() {
  const [selecionado, setSelecionado] = useState<Selecionado | null>(null)

  const filaRows = d.filaTransbordo.map((r) => ({
    ...r,
    status: <Badge variant={statusVariant(r.status)}>{r.status}</Badge>,
    acoes: <VerConversaButton onClick={() => setSelecionado(r)} />,
  }))

  const conversasRows = d.conversasAtivas.map((r) => ({
    ...r,
    acoes: <VerConversaButton onClick={() => setSelecionado(r)} />,
  }))

  const historicoRows = d.historicoRecente.map((r) => ({
    ...r,
    desfecho: <Badge variant={desfechoVariant(r.desfecho)}>{r.desfecho}</Badge>,
    acoes: <VerConversaButton onClick={() => setSelecionado(r)} />,
  }))

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Atendimento</h2>
        <p className="text-sm text-text-muted">
          Monitoramento em tempo real das conversas de qualificação e transbordo no WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {d.statsOperacao.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} helper={s.helper} />
        ))}
      </div>

      <SectionCard title="Fila de transbordo" description="Contatos direcionados ao consultor, aguardando ou já em atendimento.">
        <DataTable
          columns={[
            { key: 'protocolo', label: 'Protocolo' },
            { key: 'convenio', label: 'Convênio' },
            { key: 'regional', label: 'Regional' },
            { key: 'roteador', label: 'Roteador' },
            { key: 'tempoFila', label: 'Tempo na fila' },
            { key: 'status', label: 'Status' },
            { key: 'acoes', label: '' },
          ]}
          rows={filaRows}
        />
      </SectionCard>

      <SectionCard title="Conversas ativas" description="Sessões abertas no fluxo de qualificação, com a etapa atual da jornada.">
        <DataTable
          columns={[
            { key: 'protocolo', label: 'Protocolo' },
            { key: 'etapa', label: 'Etapa atual' },
            { key: 'canal', label: 'Canal' },
            { key: 'ultimaInteracao', label: 'Última interação' },
            { key: 'duracao', label: 'Duração' },
            { key: 'acoes', label: '' },
          ]}
          rows={conversasRows}
        />
      </SectionCard>

      <SectionCard title="Histórico recente" description="Últimas jornadas concluídas, com o desfecho final.">
        <DataTable
          columns={[
            { key: 'protocolo', label: 'Protocolo' },
            { key: 'desfecho', label: 'Desfecho' },
            { key: 'convenio', label: 'Convênio' },
            { key: 'regional', label: 'Regional' },
            { key: 'concluidoEm', label: 'Concluído em' },
            { key: 'acoes', label: '' },
          ]}
          rows={historicoRows}
        />
      </SectionCard>

      <Drawer
        open={!!selecionado}
        onClose={() => setSelecionado(null)}
        title={selecionado?.protocolo ?? ''}
        subtitle="Transcrição da conversa · somente leitura"
      >
        {selecionado && (
          <div className="flex flex-col gap-3">
            {d.getTranscript(selecionado).length === 0 && (
              <p className="text-sm text-text-muted">Contato não avançou o suficiente para gerar transcrição.</p>
            )}
            {d.getTranscript(selecionado).map((m, i) => (
              <div key={i} className={`flex ${m.autor === 'contato' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm ${
                    m.autor === 'contato' ? 'bg-primary text-white' : 'bg-background text-text'
                  }`}
                >
                  <p>{m.texto}</p>
                  <p className={`mt-1 text-[11px] ${m.autor === 'contato' ? 'text-white/70' : 'text-text-muted'}`}>{m.hora}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>
    </div>
  )
}
