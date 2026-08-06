// Gera um parágrafo de "pontos de atenção" a partir dos dados reais do
// período. Hoje é regra determinística (maior/menor valor etc.), não uma
// chamada a um modelo de IA — mas a interface já é desenhada para o formato
// final, então plugar um LLM depois é trocar só esta função por uma chamada
// de API (isso exige backend, já que a chave não pode ficar no browser).

import { kpis, maiorPerdaEvidencia, eficienciaConvenio, bloqueiosMotivos, desfechos, evolucaoDiaria } from '../data/relatoria'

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
    `${convenioMaisBloqueado.convenio} tem a maior taxa de inelegibilidade (${taxaBloqueioConvenio}% dos entrantes), puxada ` +
    `principalmente por "${motivoTop.motivo}" (${motivoTop.jornadas.toLocaleString('pt-BR')} jornadas no período).`
  )
}

export function gerarInsightDesfechos(): string {
  const total = desfechos.reduce((soma, d) => soma + d.value, 0)
  const converteu = desfechos.find((d) => d.name === 'Converteu')!
  const perdas = total - converteu.value
  const taxaPerda = porcentagem(perdas, total)

  const maiorPerda = desfechos.filter((d) => d.name !== 'Converteu').reduce((max, d) => (d.value > max.value ? d : max))

  return (
    `De ${total.toLocaleString('pt-BR')} contatos, ${converteu.value.toLocaleString('pt-BR')} (${converteu.pct}) converteram. ` +
    `Os outros ${taxaPerda}% se perderam entre abandono e inelegibilidade — a maior causa isolada é "${maiorPerda.name}" ` +
    `(${maiorPerda.value.toLocaleString('pt-BR')}, ${maiorPerda.pct}).`
  )
}

export function gerarInsightEvolucao(): string {
  const primeiro = evolucaoDiaria[0]
  const ultimo = evolucaoDiaria[evolucaoDiaria.length - 1]
  const cresceEntrantes = ((ultimo.entrantes - primeiro.entrantes) / primeiro.entrantes) * 100
  const cresceTransbordo = ((ultimo.transbordo - primeiro.transbordo) / primeiro.transbordo) * 100

  const sinalEntrantes = cresceEntrantes >= 0 ? '+' : ''
  const sinalTransbordo = cresceTransbordo >= 0 ? '+' : ''

  return (
    `Entrantes ${cresceEntrantes >= 0 ? 'cresceram' : 'caíram'} ${sinalEntrantes}${cresceEntrantes.toFixed(1).replace('.', ',')}% ` +
    `no período, mas Transbordo ${cresceTransbordo >= 0 ? 'cresceu' : 'caiu'} ${sinalTransbordo}${cresceTransbordo.toFixed(1).replace('.', ',')}% — ` +
    `${cresceTransbordo < cresceEntrantes ? 'o gargalo de atendimento está piorando conforme o volume aumenta.' : 'o atendimento está acompanhando o crescimento do volume.'}`
  )
}
