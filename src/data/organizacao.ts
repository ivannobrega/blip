// Perfis e permissões do painel ARBI. Estrutura de grupos espelha o menu
// principal (nav.ts), inspirada na tela "Membros e permissões" do Blip Go
// Personal usada como referência de DS.

export type PermissaoItem = { id: string; label: string }
export type GrupoPermissao = { grupo: string; itens: PermissaoItem[] }

export const gruposPermissao: GrupoPermissao[] = [
  { grupo: 'Início', itens: [{ id: 'inicio.ver', label: 'Ver dashboard' }] },
  {
    grupo: 'Atendimento',
    itens: [
      { id: 'atendimento.fila', label: 'Fila de transbordo' },
      { id: 'atendimento.conversas', label: 'Conversas ativas' },
      { id: 'atendimento.historico', label: 'Histórico' },
    ],
  },
  {
    grupo: 'Tipos de beneficiários',
    itens: [
      { id: 'beneficiarios.convenios', label: 'Convênios' },
      { id: 'beneficiarios.elegibilidade', label: 'Critérios de elegibilidade' },
      { id: 'beneficiarios.carteirizacao', label: 'Carteirização' },
      { id: 'beneficiarios.inclusao', label: 'Pedido de inclusão de benefício' },
    ],
  },
  { grupo: 'Relatoria', itens: [{ id: 'relatoria.ver', label: 'Ver relatórios' }] },
  { grupo: 'Organização', itens: [{ id: 'organizacao.membros', label: 'Membros e permissões' }] },
]

const todasPermissoes = gruposPermissao.flatMap((g) => g.itens.map((i) => i.id))

export type Perfil = {
  id: string
  nome: string
  membros: number
  permissoes: string[]
}

export const perfis: Perfil[] = [
  { id: 'administrador', nome: 'Administrador', membros: 4, permissoes: todasPermissoes },
  {
    id: 'gerente-regional',
    nome: 'Gerente Regional',
    membros: 12,
    permissoes: [
      'inicio.ver',
      'atendimento.fila',
      'atendimento.conversas',
      'atendimento.historico',
      'relatoria.ver',
    ],
  },
]
