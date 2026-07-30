import { ReportSections } from '../components/ReportSections'
import * as d from '../data/relatoria'

export function Relatoria() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Relatório de qualificação — Consolidado</h2>
        <p className="text-sm text-text-muted">
          Jornadas iniciadas em flow / Start · período de {d.periodo.inicio.split('-').reverse().join('/')} a{' '}
          {d.periodo.fim.split('-').reverse().join('/')}
        </p>
      </div>

      <ReportSections />
    </div>
  )
}
