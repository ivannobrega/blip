// Simula respostas de um "agente Blip" no chat de insights. Mesma lógica
// determinística de lib/insights.ts (sem chamada real a LLM) — casamento de
// palavras-chave sobre os dados reais do período, não um modelo de IA.

import { convenios, eficienciaConvenio, bloqueiosMotivos, maiorPerdaEvidencia, porRegional, kpis } from '../data/relatoria'
import { gerarInsightHome } from './insights'

function pct(str: string): number {
  const m = str.match(/([\d,]+)%$/)
  return m ? parseFloat(m[1].replace(',', '.')) : NaN
}

export function mensagemAbertura(): string {
  return (
    `Oi! Analisando os dados do período: ${gerarInsightHome()} ` +
    `Quer que eu detalhe algum ponto? Pergunte sobre inelegibilidade, convênios, regionais, transbordo ou o funil.`
  )
}

export function responderAgente(pergunta: string): string {
  const p = pergunta.toLowerCase()

  if (p.includes('bloqueio') || p.includes('ineleg')) {
    const top = eficienciaConvenio
      .filter((c) => c.entrantes > 0)
      .reduce((max, c) => (c.bloqueios / c.entrantes > max.bloqueios / max.entrantes ? c : max))
    const motivo = bloqueiosMotivos.reduce((max, m) => (m.jornadas > max.jornadas ? m : max))
    const taxa = ((top.bloqueios / top.entrantes) * 100).toFixed(1).replace('.', ',')
    return (
      `O convênio com maior taxa de inelegibilidade é ${top.convenio}, com ${taxa}% dos entrantes inelegíveis. ` +
      `O motivo mais comum no período é "${motivo.motivo}", respondendo por ${motivo.jornadas.toLocaleString('pt-BR')} jornadas (${motivo.pct} dos entrantes totais).`
    )
  }

  if (p.includes('convênio') || p.includes('convenio')) {
    const top3 = [...convenios]
      .filter((c) => !['Não informado', 'Outro'].includes(c.nome))
      .sort((a, b) => b.entrantes - a.entrantes)
      .slice(0, 3)
    const lista = top3.map((c) => `${c.nome} (${c.entrantes.toLocaleString('pt-BR')} entrantes)`).join(', ')
    return `Os convênios com mais volume no período são: ${lista}. Forças Armadas concentra o maior volume, mas também a maior taxa de inelegibilidade — vale acompanhar de perto.`
  }

  if (p.includes('region') || p.includes('roteador')) {
    const pior = porRegional
      .filter((r) => r.entrantes > 0)
      .reduce((max, r) => (pct(r.totalAbandonos) > pct(max.totalAbandonos) ? r : max))
    return `A regional com maior taxa de abandono é ${pior.regional}, com ${pior.totalAbandonos.split('· ')[1]} de abandono sobre ${pior.entrantes.toLocaleString('pt-BR')} entrantes. Pode valer revisar o atendimento por lá.`
  }

  if (p.includes('abandono') || p.includes('perda') || p.includes('funil')) {
    const maiorEtapa = maiorPerdaEvidencia.etapas.reduce((max, e) => (e.perda > max.perda ? e : max))
    return `A maior perda do funil está em "${maiorEtapa.etapa}" — ${maiorPerdaEvidencia.destaque}. Muita gente seleciona o convênio mas não chega a falar com um consultor; vale revisar o tempo de espera nessa etapa.`
  }

  if (p.includes('transbordo') || p.includes('conversão') || p.includes('conversao') || p.includes('taxa')) {
    const entrantes = kpis.find((k) => k.label === 'Entrantes')!.value
    const transbordo = kpis.find((k) => k.label === 'Transbordo ao consultor')!.value
    const taxa = ((transbordo / entrantes) * 100).toFixed(1).replace('.', ',')
    return `A taxa geral de conversão (entrantes → transbordo) é de ${taxa}% no período — ${transbordo.toLocaleString('pt-BR')} de ${entrantes.toLocaleString('pt-BR')} contatos.`
  }

  return 'Ainda não tenho uma resposta pronta pra isso. Posso detalhar: taxa de inelegibilidade por convênio, volume por convênio, abandono por regional, ou onde está a maior perda do funil — é só perguntar.'
}
