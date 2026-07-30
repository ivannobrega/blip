// Gera um parágrafo de "pontos de atenção" a partir dos dados reais do
// período. Hoje é regra determinística (maior/menor valor etc.), não uma
// chamada a um modelo de IA — mas a interface já é desenhada para o formato
// final, então plugar um LLM depois é trocar só esta função por uma chamada
// de API (isso exige backend, já que a chave não pode ficar no browser).

import { kpis, maiorPerdaEvidencia, eficienciaConvenio, bloqueiosMotivos } from '../data/relatoria'

function porcentagem(parte: number, total: number): string {
  return ((parte / total) * 100).toFixed(1).replace('.', ',')
}

export function gerarInsightHome(): string {
  const entrantes = kpis.find((k) => k.label === 'Entrantes')!.value
  const transbordo = kpis.find((k) => k.label === 'Transbordo ao consultor')!.value
  const taxaConversao = porcentagem(transbordo, entrantes)

  const maiorQuebra = maiorPerdaEvidencia.etapas.reduce((max, e) => (e.perda > max.perda ? e : max))

  const convenioMaisBloqueado = eficienciaConvenio
    .filter((c) => c.entrantes > 0)
    .reduce((max, c) => (c.bloqueios / c.entrantes > max.bloqueios / max.entrantes ? c : max))
  const taxaBloqueioConvenio = porcentagem(convenioMaisBloqueado.bloqueios, convenioMaisBloqueado.entrantes)

  const motivoTop = bloqueiosMotivos.reduce((max, m) => (m.jornadas > max.jornadas ? m : max))

  return (
    `Neste período, ${entrantes.toLocaleString('pt-BR')} pessoas iniciaram a jornada e ${transbordo.toLocaleString('pt-BR')} ` +
    `(${taxaConversao}%) chegaram ao transbordo para um consultor. O maior ponto de perda está em "${maiorQuebra.etapa}", ` +
    `onde ${maiorQuebra.taxa} dos contatos abandonam — vale investigar essa etapa primeiro. Entre os convênios, ` +
    `${convenioMaisBloqueado.convenio} tem a maior taxa de bloqueio (${taxaBloqueioConvenio}% dos entrantes), puxada ` +
    `principalmente por "${motivoTop.motivo}" (${motivoTop.jornadas.toLocaleString('pt-BR')} jornadas no período).`
  )
}
