import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Relatoria } from './pages/Relatoria'
import { Atendimento } from './pages/Atendimento'
import { TiposConsignado } from './pages/TiposConsignado'
import { TipoConsignadoDetail } from './pages/TipoConsignadoDetail'
import { Convenios } from './pages/Convenios'
import { CriteriosElegibilidade } from './pages/CriteriosElegibilidade'
import { Organizacao } from './pages/Organizacao'
import { Placeholder } from './pages/Placeholder'
import { navItems } from './nav'

const KNOWN_PATHS = ['/', '/relatoria', '/atendimento', '/configuracoes/convenios', '/organizacao']

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/relatoria" element={<Relatoria />} />
          <Route path="/atendimento" element={<Atendimento />} />
          <Route path="/organizacao" element={<Organizacao />} />
          <Route path="/configuracoes/convenios" element={<TiposConsignado />} />
          <Route path="/configuracoes/convenios/:tipo" element={<TipoConsignadoDetail />}>
            <Route index element={<Navigate to="convenios" replace />} />
            <Route path="convenios" element={<Convenios />} />
            <Route path="elegibilidade" element={<CriteriosElegibilidade />} />
            <Route path="carteirizacao" element={<Placeholder title="Carteirização" />} />
            <Route path="inclusao-beneficio" element={<Placeholder title="Pedido de inclusão de benefício" />} />
          </Route>
          {navItems
            .flatMap((item) => (item.children?.length ? item.children : [item]))
            .filter((item) => !KNOWN_PATHS.includes(item.path))
            .map((item) => (
              <Route key={item.path} path={item.path} element={<Placeholder title={item.label} />} />
            ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
