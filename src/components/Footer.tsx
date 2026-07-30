export function Footer() {
  return (
    <footer className="shrink-0 border-t border-border bg-surface px-6 py-3">
      <p className="text-center text-xs text-text-muted">
        © {new Date().getFullYear()} Blip (Take.net). Todos os direitos reservados. Painel de uso exclusivo do
        cliente ARBI — dados confidenciais, não devem ser compartilhados.
      </p>
    </footer>
  )
}
