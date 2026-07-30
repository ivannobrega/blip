import { Construction } from 'lucide-react'

export function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border bg-surface py-24 text-center">
      <Construction className="text-text-muted" size={28} />
      <p className="font-medium text-text">{title}</p>
      <p className="max-w-sm text-sm text-text-muted">
        Esta tela ainda não foi construída. Estamos começando pela Home / Dashboard.
      </p>
    </div>
  )
}
