const VARIANTS = {
  primary: 'bg-primary-tint text-primary',
  neutral: 'bg-background text-text-muted',
  danger: 'bg-red-50 text-danger',
  success: 'bg-teal-50 text-teal-700',
  warning: 'bg-amber-50 text-amber-700',
}

export function Badge({
  children,
  variant = 'neutral',
}: {
  children: React.ReactNode
  variant?: keyof typeof VARIANTS
}) {
  return (
    <span className={`inline-flex items-center rounded-pill px-2.5 py-1 text-xs font-medium ${VARIANTS[variant]}`}>
      {children}
    </span>
  )
}
