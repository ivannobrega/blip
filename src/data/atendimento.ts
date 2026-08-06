// Dados mockados de operação — sem identificadores pessoais, seguindo o mesmo
// padrão de privacidade do relatorio-quali.png (protocolo em vez de nome/CPF).

export const statsOperacao = [
  { label: 'Conversas ativas agora', value: 42, helper: 'Sessões abertas no WhatsApp' },
  { label: 'Na fila de transbordo', value: 8, helper: 'Aguardando consultor' },
  { label: 'Tempo médio de fila', value: '00:04:12', helper: 'Últimas 2 horas' },
  { label: 'Atendidos hoje', value: 187, helper: 'Direcionados ao consultor' },
]

// Últimas 2h em blocos de 24min (mesma janela de tempo pras quatro tendências
// abaixo). Mais gente na fila / mais tempo de espera é ruim — por isso essas
// duas usam invertido no StatCard; as outras duas (volume/atendidos) não.
export const filaTrendHoras = ['13:00', '13:24', '13:48', '14:12', '14:36', '15:00']
export const conversasAtivasTrend = [35, 39, 41, 38, 44, 42]
export const filaTrend = [5, 6, 9, 7, 10, 8]
export const tempoFilaTrendSegundos = [200, 175, 260, 230, 300, 252] // 252s = 00:04:12
export const atendidosHojeTrend = [142, 151, 163, 170, 178, 187]

export function formatarSegundos(s: number): string {
  const m = Math.floor(s / 60)
  const sec = Math.round(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

export function paraSegundos(tempo: string): number {
  const [h, m, s] = tempo.split(':').map(Number)
  return h * 3600 + m * 60 + s
}

// SLA de fila: 3 faixas — normal (dentro do SLA), atenção (estourou até 50%
// além do SLA) e crítico (estourou por mais que isso).
export const SLA_FILA_SEGUNDOS = paraSegundos('00:05:00')
export const SLA_ATENCAO_SEGUNDOS = SLA_FILA_SEGUNDOS * 1.5

export type StatusSla = 'normal' | 'atencao' | 'critico'

export function statusSla(segundos: number): StatusSla {
  if (segundos > SLA_ATENCAO_SEGUNDOS) return 'critico'
  if (segundos > SLA_FILA_SEGUNDOS) return 'atencao'
  return 'normal'
}

// Ordem das etapas da jornada de qualificação — usada só pra calcular o
// progresso (%) de uma conversa ativa a partir da etapa em que ela está.
export const ETAPAS_JORNADA = [
  'Início da jornada',
  'Informou CPF',
  'Selecionou convênio',
  'Triagem — situação militar',
  'Aguardando consultor',
]

export function progressoJornada(etapa: string): number {
  const i = ETAPAS_JORNADA.indexOf(etapa)
  return i === -1 ? 100 : ((i + 1) / ETAPAS_JORNADA.length) * 100
}

// Converte "há 12s" / "há 3min" em segundos, pra decidir se a última
// interação está fresca (verde) ou já demorando demais (laranja + alerta).
export function paraSegundosRelativo(texto: string): number {
  const min = texto.match(/(\d+)\s*min/)
  if (min) return Number(min[1]) * 60
  const seg = texto.match(/(\d+)\s*s/)
  return seg ? Number(seg[1]) : 0
}

export const LIMITE_INTERACAO_LENTA_SEGUNDOS = 90

export const filaTransbordo = [
  { protocolo: 'ATD-10432', convenio: 'Forças Armadas', regional: 'Nordeste', roteador: 'REGIONAL SALVADOR', tempoFila: '00:07:41', status: 'Aguardando' },
  { protocolo: 'ATD-10431', convenio: 'SIAPE', regional: 'Central', roteador: 'CENTRAL 0005', tempoFila: '00:05:58', status: 'Aguardando' },
  { protocolo: 'ATD-10429', convenio: 'INSS', regional: 'Central', roteador: 'CENTRAL 0005', tempoFila: '00:03:20', status: 'Em atendimento' },
  { protocolo: 'ATD-10427', convenio: 'Governo BA', regional: 'Nordeste', roteador: 'REGIONAL SALVADOR', tempoFila: '00:02:10', status: 'Em atendimento' },
  { protocolo: 'ATD-10425', convenio: 'Prefeitura SP', regional: 'Sudeste', roteador: 'REGIONAL SUDESTE', tempoFila: '00:01:04', status: 'Aguardando' },
]

export const conversasAtivas = [
  { protocolo: 'ATD-10440', etapa: 'Informou CPF', canal: 'WhatsApp', ultimaInteracao: 'há 12s', duracao: '00:01:02' },
  { protocolo: 'ATD-10439', etapa: 'Selecionou convênio', canal: 'WhatsApp', ultimaInteracao: 'há 40s', duracao: '00:02:15' },
  { protocolo: 'ATD-10438', etapa: 'Triagem — situação militar', canal: 'WhatsApp', ultimaInteracao: 'há 1min', duracao: '00:03:48' },
  { protocolo: 'ATD-10436', etapa: 'Aguardando consultor', canal: 'WhatsApp', ultimaInteracao: 'há 2min', duracao: '00:05:10' },
  { protocolo: 'ATD-10433', etapa: 'Início da jornada', canal: 'WhatsApp', ultimaInteracao: 'há 3min', duracao: '00:00:22' },
]

export const historicoRecente = [
  { protocolo: 'ATD-10420', desfecho: 'Convertido', convenio: 'INSS', regional: 'Central', concluidoEm: '14:52' },
  { protocolo: 'ATD-10418', desfecho: 'Abandono pós-convênio', convenio: 'Forças Armadas', regional: 'Nordeste', concluidoEm: '14:47' },
  { protocolo: 'ATD-10415', desfecho: 'Inelegível', convenio: 'Forças Armadas', regional: 'Central', concluidoEm: '14:39' },
  { protocolo: 'ATD-10411', desfecho: 'Convertido', convenio: 'SIAPE', regional: 'Central', concluidoEm: '14:31' },
  { protocolo: 'ATD-10407', desfecho: 'Abandono inicial', convenio: '—', regional: 'Sudeste', concluidoEm: '14:20' },
  { protocolo: 'ATD-10403', desfecho: 'Convertido', convenio: 'Prefeitura Salvador', regional: 'Nordeste', concluidoEm: '14:12' },
]

export type Mensagem = { autor: 'bot' | 'contato'; texto: string; hora: string }

const BASE_TRANSCRIPT: Mensagem[] = [
  { autor: 'bot', texto: 'Olá! Sou o assistente virtual do ARBI. Vou te ajudar a consultar seu crédito consignado 🙂', hora: '14:01' },
  { autor: 'bot', texto: 'Para começar, informe seu CPF (só números).', hora: '14:01' },
  { autor: 'contato', texto: '•••.•••.•••-00', hora: '14:02' },
  { autor: 'bot', texto: 'Obrigado! Qual é o seu convênio?', hora: '14:02' },
]

const CONVENIO_STEP = (convenio: string): Mensagem[] => [
  { autor: 'contato', texto: convenio, hora: '14:03' },
  { autor: 'bot', texto: `Perfeito, identificamos seu vínculo com ${convenio}. Só mais algumas perguntas rápidas de elegibilidade.`, hora: '14:03' },
]

const TRIAGEM_STEP: Mensagem[] = [
  { autor: 'bot', texto: 'Qual sua situação atual: reserva, reforma ou ativa?', hora: '14:04' },
  { autor: 'contato', texto: 'Reforma', hora: '14:04' },
]

const DESFECHO_STEP: Record<string, Mensagem[]> = {
  'Convertido': [
    { autor: 'bot', texto: 'Você é elegível! Vou te transferir para um dos nossos consultores finalizar a simulação.', hora: '14:05' },
  ],
  'Inelegível': [
    { autor: 'bot', texto: 'Pelas informações fornecidas, não conseguimos dar sequência à sua solicitação no momento.', hora: '14:05' },
  ],
  'Abandono pós-convênio': [
    { autor: 'bot', texto: 'Qual sua situação atual: reserva, reforma ou ativa?', hora: '14:04' },
  ],
  'Abandono inicial': [],
}

export function getTranscript(row: { convenio?: string; etapa?: string; desfecho?: string }): Mensagem[] {
  if (row.desfecho === 'Abandono inicial') return BASE_TRANSCRIPT.slice(0, 2)

  const convenio = row.convenio && row.convenio !== '—' ? row.convenio : 'Forças Armadas'
  let msgs = [...BASE_TRANSCRIPT]

  if (row.desfecho) {
    msgs = [...msgs, ...CONVENIO_STEP(convenio)]
    if (row.desfecho !== 'Abandono pós-convênio') msgs = [...msgs, ...TRIAGEM_STEP]
    msgs = [...msgs, ...(DESFECHO_STEP[row.desfecho] ?? [])]
    return msgs
  }

  // conversa ainda ativa: mostra até a etapa atual
  if (row.etapa === 'Informou CPF') return msgs
  msgs = [...msgs, ...CONVENIO_STEP(convenio)]
  if (row.etapa === 'Selecionou convênio') return msgs
  msgs = [...msgs, ...TRIAGEM_STEP]
  return msgs
}
