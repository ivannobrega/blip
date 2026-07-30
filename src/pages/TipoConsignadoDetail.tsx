import { Outlet, useParams, Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Tabs } from '../components/Tabs'
import { tiposConsignado, type TipoConsignadoId } from '../data/convenios'

export function TipoConsignadoDetail() {
  const { tipo: tipoId } = useParams<{ tipo: TipoConsignadoId }>()
  const tipo = tiposConsignado.find((t) => t.id === tipoId)
  const base = `/configuracoes/convenios/${tipoId}`

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          to="/configuracoes/convenios"
          className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-text-muted hover:text-text"
        >
          <ChevronLeft size={14} />
          Tipos de beneficiários
        </Link>
        <h2 className="text-xl font-semibold text-text">{tipo?.nome ?? 'Tipo de beneficiário'}</h2>
        <p className="text-sm text-text-muted">{tipo?.descricao}</p>
      </div>

      <Tabs
        items={[
          { label: 'Convênios', to: `${base}/convenios` },
          { label: 'Critérios de elegibilidade', to: `${base}/elegibilidade` },
          { label: 'Carteirização', to: `${base}/carteirizacao` },
          { label: 'Pedido de inclusão de benefício', to: `${base}/inclusao-beneficio` },
        ]}
      />

      <Outlet />
    </div>
  )
}
