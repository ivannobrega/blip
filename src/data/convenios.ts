// Convênios reais identificados no relatorio-quali.png, agora organizados
// pelos "Tipos de Consignado sem CLT" (INSS, Público, Militar, BPC/LOAS).
// Tipo de triagem (simples/triagem) é derivado da seção "Funil detalhado de
// convênios de triagem": Forças Armadas, Governo BA, Governo RJ, Prefeitura
// SP e Prefeitura Salvador passam por triagem extra; os demais são simples.

export type TipoConvenio = 'simples' | 'triagem'
export type StatusConvenio = 'ativo' | 'inativo'
export type TipoConsignadoId = 'inss' | 'publico' | 'militar' | 'bpc-loas'

export type TipoConsignado = {
  id: TipoConsignadoId
  nome: string
  descricao: string
  ativo: boolean
}

export const tiposConsignado: TipoConsignado[] = [
  { id: 'inss', nome: 'Consignado INSS', descricao: 'Para aposentados e pensionistas do INSS.', ativo: true },
  {
    id: 'publico',
    nome: 'Consignado Público',
    descricao: 'Para servidores públicos civis da ativa, aposentados ou pensionistas (SIAPE / Estados / Municípios).',
    ativo: true,
  },
  {
    id: 'militar',
    nome: 'Consignado Militar',
    descricao: 'Para membros das Forças Armadas (Exército, Marinha e Aeronáutica) e policiais militares.',
    ativo: false,
  },
  {
    id: 'bpc-loas',
    nome: 'Benefícios de Prestação Continuada',
    descricao: 'BPC/LOAS — liberado em períodos autorizados por lei para beneficiários de assistência social.',
    ativo: false,
  },
]

export type Convenio = {
  id: string
  nome: string
  categoria: TipoConsignadoId
  tipo: TipoConvenio
  status: StatusConvenio
  entrantes: number
}

export const convenios: Convenio[] = [
  { id: 'inss', nome: 'INSS', categoria: 'inss', tipo: 'simples', status: 'ativo', entrantes: 147 },
  { id: 'siape', nome: 'SIAPE', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 352 },
  { id: 'governo-ba', nome: 'Governo BA', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 15 },
  { id: 'governo-rj', nome: 'Governo RJ', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 5 },
  { id: 'prefeitura-sp', nome: 'Prefeitura SP', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 89 },
  { id: 'prefeitura-salvador', nome: 'Prefeitura Salvador', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 136 },
  { id: 'forcas-armadas', nome: 'Forças Armadas', categoria: 'militar', tipo: 'triagem', status: 'ativo', entrantes: 1051 },
]

// FGTS e Privado apareciam no relatório mas não se encaixam nos 4 tipos de
// consignado oficiais acima (FGTS-Garantia é um produto à parte) — ficam de
// fora da navegação por tipo por ora, até definirmos onde entram.

// Perguntas de triagem observadas em "Resumo da última etapa de triagem".
// Ficam vinculadas ao convênio aqui, mas a lógica/condições de bloqueio
// pertencem à tela de Critérios de Elegibilidade.
export const perguntasTriagem = [
  'Situação militar',
  'Idade',
  'Tipo de benefício',
  'Tipo de vínculo',
  'Estabilidade',
]
