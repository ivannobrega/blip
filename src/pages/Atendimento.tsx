import { useState } from 'react'
import { Eye, AlertTriangle, Flame, MessageCircle, BarChart3 } from 'lucide-react'
import { SectionCard } from '../components/SectionCard'
import { StatCard } from '../components/StatCard'
import { DataTable } from '../components/DataTable'
import { Badge } from '../components/Badge'
import { Drawer } from '../components/Drawer'
import * as d from '../data/atendimento'

const statusVariant = (status: string): 'primary' | 'neutral' => (status === 'Em atendimento' ? 'primary' : 'neutral')

const TREND_POR_LABEL: Record<string, number[]> = {
  'Conversas ativas agora': d.conversasAtivasTrend,
  'Na fila de transbordo': d.filaTrend,
  'Tempo médio de fila': d.tempoFilaTrendSegundos,
  'Atendidos hoje': d.atendidosHojeTrend,
}

// Só estas duas são "ruim se subir" (fila crescendo, espera aumentando) —
// volume de conversas e atendidos concluídos são bons quando sobem.
const LABELS_INVERTIDOS = new Set(['Na fila de transbordo', 'Tempo médio de fila'])

const SLA_LABEL: Record<d.StatusSla, string> = { normal: 'Normal', atencao: 'Atenção', critico: 'SLA Crítico' }
const SLA_BADGE: Record<d.StatusSla, 'success' | 'warning' | 'danger'> = {
  normal: 'success',
  atencao: 'warning',
  critico: 'danger',
}
const SLA_COR_TEMPO: Record<d.StatusSla, string> = {
  normal: 'text-text',
  atencao: 'font-medium text-amber-700',
  critico: 'font-semibold text-danger',
}

const desfechoVariant = (desfecho: string): 'success' | 'danger' | 'neutral' =>
  desfecho === 'Convertido' ? 'success' : desfecho === 'Inelegível' ? 'danger' : 'neutral'

// Agrupa os desfechos em 3 famílias pra resumir a composição da lista
// abaixo numa barra — mesma lógica de cor do Badge acima.
const grupoDesfecho = (desfecho: string) =>
  desfecho === 'Convertido' ? 'Convertido' : desfecho === 'Inelegível' ? 'Inelegível' : 'Abandono'
const GRUPOS_DESFECHO = ['Convertido', 'Abandono', 'Inelegível'] as const
const COR_BARRA_GRUPO: Record<string, string> = {
  Convertido: 'bg-teal-500',
  Abandono: 'bg-text-muted/50',
  Inelegível: 'bg-danger',
}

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

  // Regra de ouro de fila: maior tempo de espera primeiro (quem está há mais
  // tempo esperando é quem mais precisa de ação imediata). Ordenação
  // explícita — não depende da ordem em que os dados chegam.
  const filaRows = [...d.filaTransbordo]
    .sort((a, b) => d.paraSegundos(b.tempoFila) - d.paraSegundos(a.tempoFila))
    .map((r) => {
      const segundos = d.paraSegundos(r.tempoFila)
      const nivelSla = d.statusSla(segundos)
      return {
        ...r,
        nivelSla,
        tempoFila: (
          <span className={`inline-flex items-center gap-1 ${SLA_COR_TEMPO[nivelSla]}`}>
            {nivelSla === 'critico' && <AlertTriangle size={13} />}
            {r.tempoFila}
          </span>
        ),
        statusSla: <Badge variant={SLA_BADGE[nivelSla]}>{SLA_LABEL[nivelSla]}</Badge>,
        status: <Badge variant={statusVariant(r.status)}>{r.status}</Badge>,
        acoes: <VerConversaButton onClick={() => setSelecionado(r)} />,
      }
    })

  const conversasRows = d.conversasAtivas.map((r) => {
    const segundosInteracao = d.paraSegundosRelativo(r.ultimaInteracao)
    const lenta = segundosInteracao >= d.LIMITE_INTERACAO_LENTA_SEGUNDOS
    const progresso = d.progressoJornada(r.etapa)
    return {
      ...r,
      ultimaInteracao: (
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${lenta ? 'bg-amber-500' : 'bg-teal-500'}`} />
          {r.ultimaInteracao}
          {lenta && <AlertTriangle size={12} className="text-amber-600" />}
        </span>
      ),
      progresso: (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 overflow-hidden rounded-pill bg-background">
            <div className="h-full rounded-pill bg-primary" style={{ width: `${progresso}%` }} />
          </div>
          <span className="text-xs text-text-muted">{Math.round(progresso)}%</span>
        </div>
      ),
      acoes: <VerConversaButton onClick={() => setSelecionado(r)} />,
    }
  })

  const totalHistorico = d.historicoRecente.length
  const percentualGrupo = GRUPOS_DESFECHO.reduce(
    (acc, grupo) => {
      const qtd = d.historicoRecente.filter((r) => grupoDesfecho(r.desfecho) === grupo).length
      acc[grupo] = totalHistorico ? (qtd / totalHistorico) * 100 : 0
      return acc
    },
    {} as Record<(typeof GRUPOS_DESFECHO)[number], number>,
  )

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
        {d.statsOperacao.map((s) => {
          const trend = TREND_POR_LABEL[s.label]
          return (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.value}
              helper={s.helper}
              trend={trend}
              invertido={LABELS_INVERTIDOS.has(s.label)}
              gradient={!!trend}
              trendLabel="últimas 2h"
              trendTimes={trend ? d.filaTrendHoras : undefined}
              formatarEixo={s.label === 'Tempo médio de fila' ? d.formatarSegundos : undefined}
            />
          )
        })}
      </div>

      <SectionCard
        title="Fila de transbordo"
        icon={<Flame size={16} className="text-text-muted" />}
        description="Ordenado por tempo de espera, do maior para o menor. Status SLA classifica a urgência em 3 níveis: normal, atenção e crítico (acima de 7:30)."
      >
        <DataTable
          columns={[
            { key: 'protocolo', label: 'Protocolo' },
            { key: 'convenio', label: 'Convênio' },
            { key: 'regional', label: 'Regional' },
            { key: 'roteador', label: 'Roteador' },
            { key: 'tempoFila', label: 'Tempo na fila' },
            { key: 'statusSla', label: 'Status SLA' },
            { key: 'status', label: 'Atribuição' },
            { key: 'acoes', label: '' },
          ]}
          rows={filaRows}
          rowClassName={(row) => (row.nivelSla === 'critico' ? 'bg-danger/5' : '')}
        />
      </SectionCard>

      <SectionCard
        title="Conversas ativas no bot"
        icon={<MessageCircle size={16} className="text-text-muted" />}
        description="Sessões abertas no fluxo de qualificação. O ponto ao lado do horário fica laranja quando a última interação passou de 1min30."
      >
        <DataTable
          columns={[
            { key: 'protocolo', label: 'Protocolo' },
            { key: 'etapa', label: 'Etapa atual' },
            { key: 'canal', label: 'Canal' },
            { key: 'ultimaInteracao', label: 'Última interação' },
            { key: 'duracao', label: 'Duração' },
            { key: 'progresso', label: 'Progresso da jornada' },
            { key: 'acoes', label: '' },
          ]}
          rows={conversasRows}
        />
      </SectionCard>

      <SectionCard
        title="Histórico recente e desfechos"
        icon={<BarChart3 size={16} className="text-text-muted" />}
        description="Últimas jornadas concluídas. A barra abaixo resume a composição de desfechos desta lista."
      >
        <div className="mb-5">
          <div className="flex h-2 overflow-hidden rounded-pill bg-background">
            {GRUPOS_DESFECHO.map(
              (grupo) =>
                percentualGrupo[grupo] > 0 && (
                  <div key={grupo} className={COR_BARRA_GRUPO[grupo]} style={{ width: `${percentualGrupo[grupo]}%` }} />
                ),
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
            {GRUPOS_DESFECHO.map((grupo) => (
              <span key={grupo} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${COR_BARRA_GRUPO[grupo]}`} />
                {percentualGrupo[grupo].toFixed(0)}% {grupo}
              </span>
            ))}
          </div>
        </div>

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
