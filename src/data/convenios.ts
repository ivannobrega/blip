// Convênios reais identificados no relatorio-quali.png, mais os convênios
// adicionais informados pelo cliente (referência de tela com os chips),
// organizados pelos "Tipos de Consignado" (INSS, Público, Militar, Privado,
// BPC/LOAS). Tipo de triagem (simples/triagem) é derivado da seção "Funil
// detalhado de convênios de triagem": Forças Armadas, Governo BA, Governo
// RJ, Prefeitura SP e Prefeitura Salvador passam por triagem extra; os
// demais são simples.

export type TipoConvenio = 'simples' | 'triagem'
export type StatusConvenio = 'ativo' | 'inativo'
export type TipoConsignadoId = 'inss' | 'publico' | 'militar' | 'privado' | 'bpc-loas'

// Região geográfica real do convênio (não a regional operacional de
// roteamento usada em Atendimento/Relatoria, que é outro conceito). Convênios
// federais/nacionais (INSS, SIAPE, FGTS, CLT, Forças Armadas) não têm uma
// região única — ficam agrupados como "Nacional" na aba Regionais.
export type Regional = 'Sudeste' | 'Nordeste' | 'Centro-Oeste' | 'Sul' | 'Norte'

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
    id: 'privado',
    nome: 'Consignado Privado',
    descricao: 'Para trabalhadores CLT, via desconto em folha ou garantia do FGTS.',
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
  regional?: Regional
}

export const convenios: Convenio[] = [
  { id: 'inss', nome: 'INSS', categoria: 'inss', tipo: 'simples', status: 'ativo', entrantes: 147 },
  { id: 'siape', nome: 'SIAPE', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 352 },
  { id: 'governo-ba', nome: 'Governo BA', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 15, regional: 'Nordeste' },
  { id: 'governo-rj', nome: 'Governo RJ', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 5, regional: 'Sudeste' },
  { id: 'prefeitura-sp', nome: 'Prefeitura SP', categoria: 'publico', tipo: 'triagem', status: 'ativo', entrantes: 89, regional: 'Sudeste' },
  {
    id: 'prefeitura-salvador',
    nome: 'Prefeitura Salvador',
    categoria: 'publico',
    tipo: 'triagem',
    status: 'ativo',
    entrantes: 136,
    regional: 'Nordeste',
  },
  { id: 'forcas-armadas', nome: 'Forças Armadas', categoria: 'militar', tipo: 'triagem', status: 'ativo', entrantes: 1051 },

  // Convênios novos, informados pelo cliente a partir da referência de tela
  // (chips) — ainda sem tráfego real registrado, por isso entrantes: 0.
  { id: 'clt', nome: 'CLT', categoria: 'privado', tipo: 'simples', status: 'ativo', entrantes: 0 },
  { id: 'fgts', nome: 'FGTS', categoria: 'privado', tipo: 'simples', status: 'ativo', entrantes: 0 },
  { id: 'prefeitura-juiz-de-fora', nome: 'Prefeitura Juiz de Fora', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
  { id: 'prefeitura-saquarema', nome: 'Prefeitura Saquarema', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
  { id: 'tribunal-contas-rj', nome: 'Tribunal de Contas RJ', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
  { id: 'prefeitura-anapolis', nome: 'Prefeitura Anápolis', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Centro-Oeste' },
  { id: 'prefeitura-macae', nome: 'Prefeitura Macaé', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
  { id: 'prefeitura-teresopolis', nome: 'Prefeitura Teresópolis', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
  { id: 'tribunal-justica-ba', nome: 'Tribunal da Justiça BA', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Nordeste' },
  { id: 'gov-mt', nome: 'GOV MT', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Centro-Oeste' },
  { id: 'prefeitura-feira-santana', nome: 'Prefeitura Feira Santana', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Nordeste' },
  { id: 'prefeitura-rj', nome: 'Prefeitura RJ', categoria: 'publico', tipo: 'simples', status: 'ativo', entrantes: 0, regional: 'Sudeste' },
]

// Perguntas de triagem observadas em "Resumo da última etapa de triagem".
// Ficam vinculadas ao convênio aqui, mas a lógica/condições de inelegibilidade
// pertencem à tela de Critérios de Elegibilidade.
export const perguntasTriagem = [
  'Situação militar',
  'Idade',
  'Tipo de benefício',
  'Tipo de vínculo',
  'Estabilidade',
]
