import { useNavigate } from 'react-router-dom'
import { Lock, ChevronRight, Landmark, Building2, Shield, HeartHandshake, Power } from 'lucide-react'
import { tiposConsignado, convenios, type TipoConsignadoId } from '../data/convenios'

const ICONS: Record<TipoConsignadoId, typeof Landmark> = {
  inss: Landmark,
  publico: Building2,
  militar: Shield,
  'bpc-loas': HeartHandshake,
}

export function TiposConsignado() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Tipos de beneficiários</h2>
        <p className="text-sm text-text-muted">
          Selecione um tipo de beneficiário para configurar os convênios elegíveis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tiposConsignado.map((tipo) => {
          const Icon = ICONS[tipo.id]
          const qtdConvenios = convenios.filter((c) => c.categoria === tipo.id).length

          if (!tipo.ativo) {
            return (
              <div
                key={tipo.id}
                className="shadow-card flex min-h-72 flex-col justify-between rounded-card border border-border bg-surface p-8 opacity-75"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-text-muted">
                    <Icon size={28} />
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <p className="text-lg font-semibold text-text">{tipo.nome}</p>
                  </div>
                  <p className="mt-2 text-sm text-text-muted">{tipo.descricao}</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                    <Lock size={12} />
                    Configuração pendente
                  </span>
                  <button
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text hover:border-primary hover:text-primary"
                  >
                    <Power size={14} />
                    Ativar
                  </button>
                </div>
              </div>
            )
          }

          return (
            <button
              key={tipo.id}
              onClick={() => navigate(`/configuracoes/convenios/${tipo.id}`)}
              className="shadow-card group flex min-h-72 flex-col justify-between rounded-card border border-border bg-surface p-8 text-left transition-colors hover:border-primary"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-tint text-primary">
                  <Icon size={28} />
                </div>
                <p className="mt-5 text-lg font-semibold text-text">{tipo.nome}</p>
                <p className="mt-2 text-sm text-text-muted">{tipo.descricao}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-medium text-primary">
                  {qtdConvenios} {qtdConvenios === 1 ? 'convênio configurado' : 'convênios configurados'}
                </span>
                <ChevronRight size={20} className="shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
