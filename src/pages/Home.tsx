import { ReportSections } from '../components/ReportSections'
import { InsightCard } from '../components/InsightCard'
import { gerarInsightHome } from '../lib/insights'
import * as d from '../data/relatoria'

export function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Bem-vindo(a), Ivan 👋</h2>
        <p className="text-sm text-text-muted">
          Relatório de qualificação e transbordo do ARBI · período de{' '}
          {d.periodo.inicio.split('-').reverse().join('/')} a {d.periodo.fim.split('-').reverse().join('/')}
        </p>
      </div>

      <InsightCard texto={gerarInsightHome()} />

      <ReportSections variant="summary" />
    </div>
  )
}
