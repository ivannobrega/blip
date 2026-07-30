export function StatCard({
  label,
  value,
  helper,
  accent = 'default',
}: {
  label: string
  value: string | number
  helper?: string
  accent?: 'default' | 'danger'
}) {
  return (
    <div className="shadow-card rounded-card border border-border bg-surface p-5">
      <p className="text-sm text-text-muted">{label}</p>
      <p className={`mt-1.5 text-[26px] font-semibold leading-none ${accent === 'danger' ? 'text-danger' : 'text-text'}`}>
        {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
      </p>
      {helper && <p className="mt-1.5 text-xs text-text-muted">{helper}</p>}
    </div>
  )
}
