import type { InputHTMLAttributes } from 'react'

export function TextField({
  label,
  hint,
  ...props
}: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-text">{label}</span>
      <input
        {...props}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-tint"
      />
      {hint && <span className="text-xs text-text-muted">{hint}</span>}
    </label>
  )
}
