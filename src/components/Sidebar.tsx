import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, LogOut } from 'lucide-react'
import { navItems } from '../nav'

export function Sidebar() {
  const location = useLocation()
  const [openMenu, setOpenMenu] = useState<string | null>(
    navItems.find((item) => location.pathname.startsWith(item.path) && item.children)?.path ?? null,
  )

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <img src="/logoarbi.svg" alt="ARBI" className="h-8 w-8 shrink-0" />
        <div className="leading-tight">
          <p className="text-sm font-semibold text-text">ARBI</p>
          <p className="text-xs text-text-muted">Qualificação e Transbordo</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        {navItems.map((item) => {
          const isParentActive = location.pathname.startsWith(item.path)
          const hasChildren = !!item.children

          return (
            <div key={item.path} className="mb-1">
              {hasChildren ? (
                <button
                  onClick={() => setOpenMenu(openMenu === item.path ? null : item.path)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isParentActive
                      ? 'bg-primary-tint font-medium text-primary'
                      : 'text-text hover:bg-background'
                  }`}
                >
                  <item.icon size={18} strokeWidth={2} />
                  <span className="flex-1 text-left">{item.label}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${openMenu === item.path ? 'rotate-180' : ''}`}
                  />
                </button>
              ) : (
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-primary-tint font-medium text-primary'
                        : 'text-text hover:bg-background'
                    }`
                  }
                >
                  <item.icon size={18} strokeWidth={2} />
                  <span>{item.label}</span>
                </NavLink>
              )}

              {hasChildren && openMenu === item.path && (
                <div className="mt-1 ml-8 flex flex-col gap-1 border-l border-border pl-3">
                  {item.children!.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      className={({ isActive }) =>
                        `rounded-md px-2 py-1.5 text-sm transition-colors ${
                          isActive ? 'font-medium text-primary' : 'text-text-muted hover:text-text'
                        }`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-tint text-xs font-semibold text-primary">
            IV
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium text-text">Ivan</p>
            <p className="truncate text-xs text-text-muted">Administrador</p>
          </div>
          <button aria-label="Sair" className="text-text-muted hover:text-danger">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
