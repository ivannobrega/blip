import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Badge } from './Badge'

export function StatCard({
  label,
  value,
  helper,
  accent = 'default',
  trend,
  trendLabel = 'no período',
  gradient = false,
  invertido = false,
  trendTimes,
  formatarEixo,
  alturaGrafico,
}: {
  label: string
  value: string | number
  helper?: string
  accent?: 'default' | 'danger'
  trend?: number[]
  trendLabel?: string
  gradient?: boolean
  /** Para métricas onde subir é ruim (ex: inelegíveis, abandonos): inverte o
   * mapeamento de cor sem mudar a seta, que sempre reflete a direção real. */
  invertido?: boolean
  /** Rótulos de horário por ponto — quando presentes, mostra eixo X com o
   * horário real de cada leitura em vez de um sparkline puramente decorativo. */
  trendTimes?: string[]
  /** Formata os valores de mín/máx no eixo Y (ex: segundos → "4:12"). */
  formatarEixo?: (v: number) => string
  /** Altura do gráfico em px, sobrepondo o padrão — usado pra igualar a
   * altura do card a um vizinho mais alto (ex: card do funil ao lado). */
  alturaGrafico?: number
}) {
  const temTendencia = !!trend && trend.length > 1
  // Cor derivada da direção real do dado (início → fim do período), não decorativa.
  const subiu = temTendencia ? trend![trend!.length - 1] >= trend![0] : true
  const positivo = invertido ? !subiu : subiu
  // Verde/vermelho só no gráfico (linha + preenchimento), refletindo a
  // direção real do dado. Fundo do card fica num cinza bem claro, neutro,
  // sem depender da tendência.
  const corGrafico = positivo ? '#84EBBC' : '#FBC5C5'
  const variacao = temTendencia && trend![0] !== 0 ? ((trend![trend!.length - 1] - trend![0]) / trend![0]) * 100 : 0
  const gradientId = `spark-${label.replace(/\s+/g, '-')}`

  const fundoClasse = gradient ? 'bg-gradient-to-br from-surface to-background' : 'bg-surface'

  const mostrarEixos = temTendencia && !!trendTimes
  const formatador = formatarEixo ?? ((v: number) => v.toLocaleString('pt-BR'))
  const valorMin = temTendencia ? Math.min(...trend!) : 0
  const valorMax = temTendencia ? Math.max(...trend!) : 0
  const dadosGrafico = temTendencia ? trend!.map((v, i) => ({ v, t: trendTimes?.[i] })) : []

  return (
    <div className={`shadow-card overflow-hidden rounded-card border border-border p-5 ${fundoClasse}`}>
      {/* min-h reserva espaço pra 2 linhas — evita que o valor desalinhe entre
          cards quando o título quebra linha em uns e não em outros. */}
      <p className="min-h-10 text-sm text-text-muted">{label}</p>
      <p className={`mt-1.5 text-[26px] font-semibold leading-none ${accent === 'danger' ? 'text-danger' : 'text-text'}`}>
        {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
      </p>
      {helper && <p className="mt-1.5 text-xs text-text-muted">{helper}</p>}

      {temTendencia && (
        <>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge variant={positivo ? 'success' : 'danger'}>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                {subiu ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {variacao >= 0 ? '+' : ''}
                {variacao.toFixed(1).replace('.', ',')}%
              </span>
            </Badge>
            <span className="whitespace-nowrap text-xs text-text-muted">{trendLabel}</span>
          </div>

          <div
            className="-mx-5 -mb-5 mt-2"
            style={{ height: alturaGrafico ?? (mostrarEixos ? 96 : 56) }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={dadosGrafico}
                margin={{ top: 6, right: 10, bottom: mostrarEixos ? 2 : 0, left: mostrarEixos ? 6 : 0 }}
              >
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={corGrafico} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={corGrafico} stopOpacity={0} />
                  </linearGradient>
                </defs>
                {/* Domínio ajustado ao min/max real dos dados (com folga) em vez de
                    começar em zero — sem isso a variação real fica esmagada. */}
                <YAxis
                  hide={!mostrarEixos}
                  domain={([min, max]: readonly [number, number]) => {
                    const folga = (max - min) * 0.15 || 1
                    return [min - folga, max + folga]
                  }}
                  ticks={[valorMin, valorMax]}
                  tickFormatter={formatador}
                  tickLine={false}
                  axisLine={false}
                  fontSize={9}
                  stroke="var(--color-text-muted)"
                  width={30}
                />
                {mostrarEixos && (
                  <XAxis
                    dataKey="t"
                    tickLine={false}
                    axisLine={false}
                    fontSize={9}
                    stroke="var(--color-text-muted)"
                    interval={0}
                    tickMargin={4}
                  />
                )}
                <Area type="linear" dataKey="v" stroke={corGrafico} strokeWidth={2} fill={`url(#${gradientId})`} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  )
}
