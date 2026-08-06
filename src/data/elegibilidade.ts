// Regras de inelegibilidade por pergunta de triagem. Motivo/jornadas/taxa vêm de
// "Bloqueios e sinais a acompanhar" no relatorio-quali.png; a condição
// legível e o agrupamento por pergunta são interpretação sobre esses códigos.

import { bloqueiosMotivos } from './relatoria'
import { perguntasTriagem } from './convenios'

export { perguntasTriagem }

export type RegraElegibilidade = {
  id: string
  pergunta: string
  condicao: string
  motivo: string
  jornadas: number
  taxa: string
  ativa: boolean
}

const CONDICAO_POR_MOTIVO: Record<string, string> = {
  bloqueio_reg_militar_temporario: 'Situação militar = Temporário',
  bloqueio_reg_pensionista_outro: 'Tipo de benefício = Pensionista (outro)',
  bloqueio_reg_idade_77_ou_mais: 'Idade ≥ 77 anos',
  bloqueio_reg_vinculo_invalido: 'Tipo de vínculo = Inválido',
  bloqueio_reg_militar_carreira_sem_estabilidade: 'Estabilidade = Carreira, sem estabilidade',
  inelegivel_outro: 'Nenhuma das condições acima (fallback)',
}

const PERGUNTA_POR_MOTIVO: Record<string, string> = {
  bloqueio_reg_militar_temporario: 'Situação militar',
  bloqueio_reg_pensionista_outro: 'Tipo de benefício',
  bloqueio_reg_idade_77_ou_mais: 'Idade',
  bloqueio_reg_vinculo_invalido: 'Tipo de vínculo',
  bloqueio_reg_militar_carreira_sem_estabilidade: 'Estabilidade',
  inelegivel_outro: 'Outro',
}

export const regras: RegraElegibilidade[] = bloqueiosMotivos.map((m) => ({
  id: m.motivo,
  pergunta: PERGUNTA_POR_MOTIVO[m.motivo] ?? 'Outro',
  condicao: CONDICAO_POR_MOTIVO[m.motivo] ?? '—',
  motivo: m.motivo,
  jornadas: m.jornadas,
  taxa: m.pct,
  ativa: true,
}))
