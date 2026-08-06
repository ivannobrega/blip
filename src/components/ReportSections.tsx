import {
  BarChart,
  Bar,
  LineChart,
  Line,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
} from 'recharts'
import { SectionCard } from './SectionCard'
import { StatCard } from './StatCard'
import { FunilStatCard } from './FunilStatCard'
import { DataTable } from './DataTable'
import { ChartInsight } from './ChartInsight'
import { gerarInsightDesfechos, gerarInsightEvolucao } from '../lib/insights'
import * as d from '../data/relatoria'
import { regras as regrasElegibilidade } from '../data/elegibilidade'

const AXIS_STYLE = { tickLine: false as const, axisLine: false as const, fontSize: 12, stroke: '#a3a3a3' }

// Paleta de marca (3ª linha, mais saturada) — cores distintas por categoria
// em vez de tons de azul quase iguais. Verde/vermelho mantêm o significado
// positivo/negativo já usado nos StatCards. Evolução diária reusa as mesmas
// cores das barras pra manter as linhas claramente distinguíveis.
const CORES_DESFECHOS = ['#35DE90', '#FCAA73', '#FCE173', '#A85AED', '#F67979']

// Paleta pedida pelo cliente pra Evolução diária: cores categóricas de alto
// contraste + rotulagem direta no fim de cada linha (em vez de depender só
// da legenda pra decifrar linhas que se cruzam).
const CORES_EVOLUCAO = {
  entrantes: '#1E6BF1', // Azul médio — volume total
  cpf: '#F97316', // Laranja — primeira ação
  convenio: '#0D9488', // Verde mar
  transbordo: '#9370DB', // Roxo médio — métrica de objetivo
}

// Rótulo direto no fim de cada linha (nome + valor), só no último ponto —
// evita depender da legenda pra decifrar linhas que se cruzam no meio do gráfico.
// Tipado como `any` de propósito: o `content` do LabelList do Recharts tem um
// tipo de Props interno complexo (união com booleans, arrays etc.) que não
// vale a pena replicar aqui só pra passar no type-check.
function rotuloFinalDaLinha(nome: string, cor: string) {
  return (props: any) => {
    const { x, y, index, value } = props as { x?: number; y?: number; index?: number; value?: number }
    if (index !== d.evolucaoDiaria.length - 1 || x === undefined || y === undefined) return null
    return (
      <text x={x + 8} y={y} dy={4} fill={cor} fontSize={12} fontWeight={600}>
        {nome} {Number(value).toLocaleString('pt-BR')}
      </text>
    )
  }
}

// Inelegíveis e Abandonos são métricas onde subir é ruim — a cor do card
// inverte (queda = azul/bom, alta = vermelho/ruim), a seta continua
// refletindo a direção real do dado.
type ChaveEvolucaoNumerica = Exclude<keyof (typeof d.evolucaoDiaria)[number], 'dia'>

const TREND_POR_KPI: Record<string, { key: ChaveEvolucaoNumerica; invertido?: boolean }> = {
  Entrantes: { key: 'entrantes' },
  'Informou CPF': { key: 'cpf' },
  'Selecionou convênio': { key: 'convenio' },
  'Transbordo ao consultor': { key: 'transbordo' },
  Inelegíveis: { key: 'bloqueios', invertido: true },
  Abandonos: { key: 'abandonos', invertido: true },
}

// Os 4 primeiros KPIs (Entrantes → Transbordo) são os próprios degraus do
// funil: cada card ganha um preenchimento na base proporcional ao seu valor
// (relativo ao maior, Entrantes), então a altura do cartão inteiro forma a
// escada — sem repetir números numa seção separada. Inelegíveis/Abandonos não
// fazem parte da sequência e continuam como StatCard normal.
// Paleta oficial "Blip Blue" — teste: claro → escuro (Blip Light → Blip Action → Dark Blip → Night Blip).
const CORES_FUNIL = ['#C5D9FB', '#1968F0', '#0C4EC0', '#072F73']
const ALTURA_PREENCHIMENTO_MAX = 160
const ALTURA_PREENCHIMENTO_MIN = 12
// Compensa a estrutura levemente diferente do StatCard (o card do funil tem
// um bloco de preenchimento separado; o StatCard normal embute o gráfico no
// mesmo container com padding) — sem isso o card fica ~12px mais baixo que o
// primeiro card do funil, que é a régua de altura pedida pelo cliente.
const ALTURA_GRAFICO_STATCARD = ALTURA_PREENCHIMENTO_MAX + 12

const TOTAL_ENTRANTES = d.kpis.find((k) => k.label === 'Entrantes')!.value

// Mesma base de entrantes do funil (soma bate com o KPI "Entrantes"), só que
// quebrada por convênio/produto — pra mostrar como esse total se distribui.
const CONVENIOS_POR_PARTICIPACAO = [...d.convenios]
  .sort((a, b) => b.entrantes - a.entrantes)
  .map((c) => ({ ...c, pct: (c.entrantes / TOTAL_ENTRANTES) * 100 }))

// content em vez de dataKey/formatter: o LabelList não renderizava o texto
// quando o dataKey do rótulo era diferente do dataKey da barra (bug
// observado nesta versão do Recharts) — lendo direto do array pelo índice
// contorna isso.
function rotuloParticipacao(props: any) {
  const { x, y, width, height, index } = props as { x?: number; y?: number; width?: number; height?: number; index?: number }
  const item = index !== undefined ? CONVENIOS_POR_PARTICIPACAO[index] : undefined
  if (!item || x === undefined || y === undefined || width === undefined || height === undefined) return null
  return (
    <text x={x + width + 8} y={y + height / 2} dy={4} fontSize={12} fill="var(--color-text)">
      {item.pct.toFixed(1).replace('.', ',')}%
    </text>
  )
}

export function ReportSections({ variant = 'full' }: { variant?: 'summary' | 'full' }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {d.kpis.map((k, i) => {
          const config = TREND_POR_KPI[k.label]
          const trend = config ? d.evolucaoDiaria.map((dia) => dia[config.key]) : undefined

          if (i < 4) {
            const altura = Math.max((d.funil[i].valor / d.funil[0].valor) * ALTURA_PREENCHIMENTO_MAX, ALTURA_PREENCHIMENTO_MIN)
            return (
              <FunilStatCard
                key={k.label}
                label={k.label}
                value={k.value}
                helper={k.helper}
                trend={trend}
                alturaPreenchimento={altura}
                corPreenchimento={CORES_FUNIL[i]}
                atrasoAnimacao={i * 150}
              />
            )
          }

          return (
            <StatCard
              key={k.label}
              label={k.label}
              value={k.value}
              helper={k.helper}
              trend={trend}
              invertido={config?.invertido}
              gradient
              trendTimes={trend ? d.evolucaoDiaria.map((dia) => dia.dia) : undefined}
              alturaGrafico={ALTURA_GRAFICO_STATCARD}
            />
          )
        })}
      </div>

      <SectionCard
        title="Participação por convênio"
        description="Como os entrantes do funil acima se distribuem entre convênios e produtos, do maior para o menor."
      >
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={CONVENIOS_POR_PARTICIPACAO} layout="vertical" margin={{ top: 4, right: 56, bottom: 4, left: 4 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="nome" width={140} {...AXIS_STYLE} />
            <Tooltip formatter={(_v, _n, item: any) => [`${item.payload.entrantes.toLocaleString('pt-BR')} entrantes`, item.payload.nome]} />
            <Bar dataKey="entrantes" fill="#1E6BF1" radius={[0, 4, 4, 0]} barSize={14}>
              <LabelList content={rotuloParticipacao} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </SectionCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SectionCard title="Composição dos desfechos" description="Participação sobre os entrantes filtrados.">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={d.desfechos} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 4 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={140} {...AXIS_STYLE} />
              <Tooltip formatter={(v, _n, item) => [`${Number(v).toLocaleString('pt-BR')} (${item.payload.pct})`, 'Contatos']} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={22}>
                {d.desfechos.map((entry, i) => (
                  <Cell key={entry.name} fill={CORES_DESFECHOS[i % CORES_DESFECHOS.length]} />
                ))}
                <LabelList
                  dataKey="value"
                  position="right"
                  formatter={(v) => Number(v).toLocaleString('pt-BR')}
                  fill="var(--color-text)"
                  fontSize={12}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <ChartInsight label="Insight" texto={gerarInsightDesfechos()} />
        </SectionCard>

        <SectionCard title="Evolução diária" description="Entrantes, CPF, convênio e transbordo por data do Start.">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={d.evolucaoDiaria} margin={{ top: 8, right: 96, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="dia" {...AXIS_STYLE} />
              <YAxis width={30} {...AXIS_STYLE} />
              <Tooltip />
              <Line type="linear" dataKey="entrantes" name="Entrantes" stroke={CORES_EVOLUCAO.entrantes} strokeWidth={4} dot={false}>
                <LabelList content={rotuloFinalDaLinha('Entrantes', CORES_EVOLUCAO.entrantes)} />
              </Line>
              <Line type="linear" dataKey="cpf" name="CPF" stroke={CORES_EVOLUCAO.cpf} strokeWidth={4} dot={false}>
                <LabelList content={rotuloFinalDaLinha('CPF', CORES_EVOLUCAO.cpf)} />
              </Line>
              <Line type="linear" dataKey="convenio" name="Convênio" stroke={CORES_EVOLUCAO.convenio} strokeWidth={4} dot={false}>
                <LabelList content={rotuloFinalDaLinha('Convênio', CORES_EVOLUCAO.convenio)} />
              </Line>
              <Line type="linear" dataKey="transbordo" name="Transbordo" stroke={CORES_EVOLUCAO.transbordo} strokeWidth={4} dot={false}>
                <LabelList content={rotuloFinalDaLinha('Transbordo', CORES_EVOLUCAO.transbordo)} />
              </Line>
            </LineChart>
          </ResponsiveContainer>
          <ChartInsight label="Insight" texto={gerarInsightEvolucao()} />
        </SectionCard>
      </div>

      {variant === 'full' && (
        <>
          <SectionCard title="Comparativo por roteador" description="Todos os sete roteadores autorizados; taxas sobre seus próprios entrantes filtrados.">
            <DataTable
              columns={[
                { key: 'roteador', label: 'Roteador' },
                { key: 'localidade', label: 'Localidade' },
                { key: 'regional', label: 'Regional' },
                { key: 'entrantes', label: 'Entrantes' },
                { key: 'cpf', label: 'CPF' },
                { key: 'convenio', label: 'Convênio' },
                { key: 'transbordo', label: 'Transbordo' },
                { key: 'bloqueios', label: 'Inelegíveis' },
                { key: 'abInicial', label: 'Abandono inicial' },
                { key: 'abPosCpf', label: 'Abandono pós-CPF' },
                { key: 'abPosConvenio', label: 'Abandono pós-convênio' },
              ]}
              rows={d.comparativoRoteador}
            />
          </SectionCard>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SectionCard title="Maior perda entre evidências" description={d.maiorPerdaEvidencia.destaque}>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={d.maiorPerdaEvidencia.etapas} margin={{ left: 0 }}>
                  <CartesianGrid vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="etapa" interval={0} tick={{ width: 100 }} {...AXIS_STYLE} fontSize={11} />
                  <YAxis width={30} {...AXIS_STYLE} />
                  <Tooltip />
                  <Bar dataKey="perda" name="Perda" fill="#8a0000" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>

            <SectionCard title="Tipos e motivos de abandono" description="Motivo seguro por tipo de abandono.">
              <DataTable
                columns={[
                  { key: 'tipo', label: 'Tipo' },
                  { key: 'motivo', label: 'Motivo seguro' },
                  { key: 'jornadas', label: 'Jornadas' },
                  { key: 'taxa', label: 'Taxa sobre entrantes' },
                ]}
                rows={d.tiposMotivosAbandono}
              />
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SectionCard title="Por localidade" description="Entrantes e abandonos por localidade.">
              <DataTable
                columns={[
                  { key: 'local', label: 'Localidade' },
                  { key: 'entrantes', label: 'Entrantes' },
                  { key: 'inicial', label: 'Inicial' },
                  { key: 'posCpf', label: 'Pós-CPF' },
                  { key: 'posConvenio', label: 'Pós-convênio' },
                  { key: 'totalAbandonos', label: 'Total abandonos' },
                ]}
                rows={d.porLocalidade}
              />
            </SectionCard>

            <SectionCard title="Por regional" description="Entrantes e abandonos por regional.">
              <DataTable
                columns={[
                  { key: 'regional', label: 'Regional' },
                  { key: 'entrantes', label: 'Entrantes' },
                  { key: 'inicial', label: 'Inicial' },
                  { key: 'posCpf', label: 'Pós-CPF' },
                  { key: 'posConvenio', label: 'Pós-convênio' },
                  { key: 'totalAbandonos', label: 'Total abandonos' },
                ]}
                rows={d.porRegional}
              />
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SectionCard title="Entrypoint e abandonos" description="Entrantes e abandonos por entrada segura.">
              <ResponsiveContainer width="100%" height={130}>
                <BarChart data={d.entrypointAbandonos} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="grupo" width={100} {...AXIS_STYLE} />
                  <Tooltip />
                  <Bar dataKey="entrantes" fill="#1e6bf1" radius={[0, 4, 4, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>

            <SectionCard title="Origem e abandonos" description="Entrantes e abandonos por origem.">
              <ResponsiveContainer width="100%" height={130}>
                <BarChart data={d.origemAbandonos} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="grupo" width={100} {...AXIS_STYLE} />
                  <Tooltip />
                  <Bar dataKey="entrantes" fill="#1e6bf1" radius={[0, 4, 4, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SectionCard title="Convênio simples x triagem" description="Tipo derivado da lista fechada de convênios de triagem.">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={d.convenioSimplesTriagem} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="tipo" width={100} {...AXIS_STYLE} />
                  <Tooltip />
                  <Bar dataKey="entrantes" fill="#8fb8f7" radius={[0, 4, 4, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>

            <SectionCard title="Comparação da maior quebra" description="Volume da maior diferença por convênio nos filtros selecionados.">
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={d.maiorQuebraConvenio} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="convenio" width={110} {...AXIS_STYLE} />
                  <Tooltip />
                  <Bar dataKey="perda" fill="#8a0000" radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>
          </div>

          <SectionCard title="Eficiência por convênio" description="CPF, convênio e transbordo são evidências de presença; as taxas CPF→convênio e convênio→transbordo comparam essas evidências.">
            <DataTable
              columns={[
                { key: 'convenio', label: 'Convênio' },
                { key: 'estado', label: 'Estado' },
                { key: 'entrantes', label: 'Entrantes' },
                { key: 'cpf', label: 'CPF' },
                { key: 'convenioN', label: 'Convênio' },
                { key: 'transbordo', label: 'Transbordo' },
                { key: 'bloqueios', label: 'Inelegíveis' },
                { key: 'transbordoEntrantes', label: 'Transbordo/entrantes' },
                { key: 'cpfConvenio', label: 'CPF→convênio' },
                { key: 'convenioTransbordo', label: 'Convênio→transbordo' },
              ]}
              rows={d.eficienciaConvenio}
            />
          </SectionCard>

          <SectionCard title="Funil detalhado de convênios de triagem" description="Forças Armadas, Governo BA, Governo RJ, Prefeitura SP e Prefeitura Salvador.">
            <DataTable
              columns={[
                { key: 'convenio', label: 'Convênio' },
                { key: 'entrantes', label: 'Entrantes' },
                { key: 'cpf', label: 'CPF' },
                { key: 'convenioPct', label: 'Convênio' },
                { key: 'transbordo', label: 'Transbordo' },
                { key: 'bloqueios', label: 'Inelegíveis' },
                { key: 'abandonos', label: 'Abandonos' },
              ]}
              rows={d.funilTriagem}
            />
          </SectionCard>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SectionCard title="Resumo da última etapa de triagem" description="A pergunta é classificada; a resposta bruta não é armazenada.">
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={d.ultimaEtapaTriagem} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="etapa" width={110} {...AXIS_STYLE} fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="jornadas" fill="#1e6bf1" radius={[0, 4, 4, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </SectionCard>

            <SectionCard title="Inelegibilidade e sinais a acompanhar" description="Razões regulatórias inferidas ou categorizadas, sem respostas brutas.">
              <ResponsiveContainer width="100%" height={170}>
                <BarChart data={regrasElegibilidade} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="condicao" width={220} {...AXIS_STYLE} fontSize={9} />
                  <Tooltip />
                  <Bar dataKey="jornadas" fill="#8a0000" radius={[0, 4, 4, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {d.sinaisAcompanhar.map((s) => (
                  <StatCard key={s.label} label={s.label} value={s.value} accent="danger" />
                ))}
              </div>
            </SectionCard>
          </div>
        </>
      )}
    </div>
  )
}
