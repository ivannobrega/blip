import {
  Home,
  MessageSquare,
  Landmark,
  FileInput,
  ShieldCheck,
  Layers,
  BarChart3,
  Users,
  Settings,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  path: string
  icon: LucideIcon
  children?: { label: string; path: string }[]
}

export const navItems: NavItem[] = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Atendimento', path: '/atendimento', icon: MessageSquare },
  { label: 'Convênios', path: '/configuracoes/convenios', icon: Landmark },
  { label: 'Relatoria', path: '/relatoria', icon: BarChart3 },
  { label: 'Organização', path: '/organizacao', icon: Users },
  { label: 'Configurações', path: '/config', icon: Settings },
]

// ícones adicionais usados na Home ficam disponíveis via lucide-react diretamente
export const icons = { FileInput, ShieldCheck, Layers }
