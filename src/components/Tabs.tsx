import { NavLink } from 'react-router-dom'

export function Tabs({ items }: { items: { label: string; to: string }[] }) {
  return (
    <div className="flex gap-6 overflow-x-auto border-b border-border">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `-mb-px shrink-0 whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors ${
              isActive ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  )
}
