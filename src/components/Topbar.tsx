import { Bell, Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export function Topbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <h1 className="text-sm font-semibold uppercase tracking-wide text-text">
        Painel de Qualificação e Transbordo
      </h1>
      <div className="flex items-center gap-4">
        <select
          className="rounded-md border border-border bg-background px-2 py-1.5 text-sm text-text"
          defaultValue="Administrador"
          aria-label="Papel de acesso"
        >
          <option>Administrador</option>
          <option>Gerente Regional</option>
        </select>
        <img src="/logoBlip2.svg" alt="Blip" className="h-[18px] w-auto" />
        <button
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
          className="text-text-muted hover:text-text"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button aria-label="Notificações" className="text-text-muted hover:text-text">
          <Bell size={18} />
        </button>
      </div>
    </header>
  )
}
