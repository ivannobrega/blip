import { useEffect, useState } from 'react'
import { AreaChart, Area, YAxis, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Badge } from './Badge'

/**
 * Card de KPI que É o próprio degrau do funil: a altura do preenchimento
 * azul embaixo do conteúdo é proporcional ao valor (relativo ao maior KPI
 * do funil), então o cartão inteiro cresce/encolhe formando a escada do
 * funil — sem repetir os números em uma seção separada.
 */
export function FunilStatCard({
  label,
  value,
  helper,
  trend,
  alturaPreenchimento,
  corPreenchimento,
  atrasoAnimacao = 0,
}: {
  label: string
  value: string | number
  helper?: string
  trend?: number[]
  /** Altura em px do bloco de preenchimento, proporcional ao valor do KPI. */
  alturaPreenchimento: number
  corPreenchimento: string
  /** Atraso em ms antes do preenchimento animar — escalona os cards da
   * esquerda pra direita em vez de todos crescerem juntos. */
  atrasoAnimacao?: number
}) {
  // Nasce com altura 0 e só cresce depois do mount, senão a transição CSS
  // não dispara (o navegador já pintaria o elemento na altura final).
  const [animado, setAnimado] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimado(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const temTendencia = !!trend && trend.length > 1
  const subiu = temTendencia ? trend![trend!.length - 1] >= trend![0] : true
  const corSparkline = subiu ? '#84EBBC' : '#FBC5C5'
  const variacao = temTendencia && trend![0] !== 0 ? ((trend![trend!.length - 1] - trend![0]) / trend![0]) * 100 : 0
  const gradientId = `funilspark-${label.replace(/\s+/g, '-')}`

  return (
    <div className="shadow-card flex flex-col overflow-hidden rounded-card border border-border bg-surface">
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          {/* min-h reserva espaço pra 2 linhas — evita que o valor desalinhe
              entre cards quando o título quebra linha em uns e não em outros. */}
          <p className="min-h-10 text-sm text-text-muted">{label}</p>
          {temTendencia && (
            <div className="h-8 w-20 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend!.map((v) => ({ v }))} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={corSparkline} stopOpacity={0.35} />
                      <stop offset="95%" stopColor={corSparkline} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <YAxis
                    hide
                    domain={([min, max]: readonly [number, number]) => {
                      const folga = (max - min) * 0.15 || 1
                      return [min - folga, max + folga]
                    }}
                  />
                  <Area type="linear" dataKey="v" stroke={corSparkline} strokeWidth={2} fill={`url(#${gradientId})`} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <p className="mt-1.5 text-[26px] font-semibold leading-none text-text">
          {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
        </p>
        {helper && <p className="mt-1.5 text-xs text-text-muted">{helper}</p>}

        {temTendencia && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge variant={subiu ? 'success' : 'danger'}>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                {subiu ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {variacao >= 0 ? '+' : ''}
                {variacao.toFixed(1).replace('.', ',')}%
              </span>
            </Badge>
            <span className="whitespace-nowrap text-xs text-text-muted">no período</span>
          </div>
        )}
      </div>

      <div
        style={{
          height: animado ? alturaPreenchimento : 0,
          backgroundColor: corPreenchimento,
          transition: 'height 700ms ease-out',
          transitionDelay: `${atrasoAnimacao}ms`,
        }}
      />
    </div>
  )
}
