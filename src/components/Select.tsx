import type { SelectHTMLAttributes } from 'react'

export function Select({
  label,
  hint,
  children,
  ...props
}: { label: string; hint?: string; children: React.ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-text">{label}</span>
      <select
        {...props}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-tint"
      >
        {children}
      </select>
      {hint && <span className="text-xs text-text-muted">{hint}</span>}
    </label>
  )
}
