import type { ReactNode } from 'react'

export function SectionCard({
  title,
  description,
  icon,
  children,
  className = '',
}: {
  title?: string
  description?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`shadow-card rounded-card border border-border bg-surface p-6 ${className}`}>
      {title && (
        <p className="flex items-center gap-2 text-[15px] font-semibold text-text">
          {icon}
          {title}
        </p>
      )}
      {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
      <div className={title || description ? 'mt-5' : ''}>{children}</div>
    </div>
  )
}
