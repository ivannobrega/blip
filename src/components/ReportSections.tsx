import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'
import { SectionCard } from './SectionCard'
import { StatCard } from './StatCard'
import { DataTable } from './DataTable'
import * as d from '../data/relatoria'

// Paleta contida: azul (marca) como cor de dados principal, cinza neutro como
// apoio, vermelho reservado só para perda/bloqueio. Evita o efeito "planilha".
const CHART_COLORS = ['#1e6bf1', '#8fb8f7', '#c7d2f8', '#767676', '#8a0000']
const AXIS_STYLE = { tickLine: false as const, axisLine: false as const, fontSize: 12, stroke: '#a3a3a3' }

export function ReportSections({ variant = 'full' }: { variant?: 'summary' | 'full' }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {d.kpis.map((k) => (
          <StatCard key={k.label} label={k.label} value={k.value} helper={k.helper} />
        ))}
      </div>

      <SectionCard title="Funil geral" description="Conversão da etapa = etapa atual ÷ etapa anterior; conversão total = etapa atual ÷ entrantes.">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {d.funil.map((step) => (
            <div key={step.etapa} className="rounded-xl bg-primary-tint p-4">
              <p className="text-xs font-medium text-primary">{step.etapa}</p>
              <p className="mt-1.5 text-2xl font-semibold text-text">{step.valor.toLocaleString('pt-BR')}</p>
              <p className="mt-0.5 text-xs text-text-muted">{step.detalhe}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SectionCard title="Composição dos desfechos" description="Participação sobre os entrantes filtrados.">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={d.desfechos} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {d.desfechos.map((entry, i) => (
                  <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-col gap-2">
            {d.desfechos.map((entry, i) => (
              <div key={entry.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-text-muted">
                  <span className="h-2 w-2 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                  {entry.name}
                </span>
                <span className="font-medium text-text">
                  {entry.value.toLocaleString('pt-BR')} ({entry.pct})
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Evolução diária" description="Entrantes, CPF, convênio e transbordo por data do Start.">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={d.evolucaoDiaria}>
              <CartesianGrid vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="dia" {...AXIS_STYLE} />
              <YAxis width={30} {...AXIS_STYLE} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="entrantes" name="Entrantes" stroke="#1e6bf1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="cpf" name="CPF" stroke="#8fb8f7" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="convenio" name="Convênio" stroke="#c7d2f8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="transbordo" name="Transbordo" stroke="#767676" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      {variant === 'full' && (
        <>
          <SectionCard title="Desfechos e perdas" description="Destino final de cada jornada filtrada.">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={d.desfechos} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" {...AXIS_STYLE} />
                <YAxis type="category" dataKey="name" width={150} {...AXIS_STYLE} />
                <Tooltip />
                <Bar dataKey="value" fill="#1e6bf1" radius={[0, 4, 4, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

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
                { key: 'bloqueios', label: 'Bloqueios' },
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

          <SectionCard title="Convênios" description="Entrantes, bloqueios e transbordo por convênio.">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={d.convenios} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" {...AXIS_STYLE} />
                <YAxis type="category" dataKey="nome" width={130} {...AXIS_STYLE} />
                <Tooltip />
                <Bar dataKey="entrantes" fill="#1e6bf1" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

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
                { key: 'bloqueios', label: 'Bloqueios' },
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
                { key: 'bloqueios', label: 'Bloqueios' },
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

            <SectionCard title="Bloqueios e sinais a acompanhar" description="Razões regulatórias inferidas ou categorizadas, sem respostas brutas.">
              <ResponsiveContainer width="100%" height={170}>
                <BarChart data={d.bloqueiosMotivos} layout="vertical" margin={{ left: 24 }}>
                  <XAxis type="number" {...AXIS_STYLE} />
                  <YAxis type="category" dataKey="motivo" width={180} {...AXIS_STYLE} fontSize={10} />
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
