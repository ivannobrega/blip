import { Outlet } from 'react-router-dom'
import { Tabs } from '../components/Tabs'

const base = '/configuracoes/convenios'

export function ConveniosLayout() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Convênios</h2>
        <p className="text-sm text-text-muted">Convênios elegíveis, organizados por região ou por produto.</p>
      </div>

      <Tabs
        items={[
          { label: 'Convênios', to: `${base}/lista` },
          { label: 'Critérios de elegibilidade', to: `${base}/elegibilidade` },
          { label: 'Carteirização', to: `${base}/carteirizacao` },
          { label: 'Pedido de inclusão de benefício', to: `${base}/inclusao-beneficio` },
        ]}
      />

      <Outlet />
    </div>
  )
}
