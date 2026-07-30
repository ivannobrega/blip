import type { ReactNode } from 'react'

export function SectionCard({
  title,
  description,
  children,
  className = '',
}: {
  title?: string
  description?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`shadow-card rounded-card border border-border bg-surface p-6 ${className}`}>
      {title && <p className="text-[15px] font-semibold text-text">{title}</p>}
      {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
      <div className={title || description ? 'mt-5' : ''}>{children}</div>
    </div>
  )
}
