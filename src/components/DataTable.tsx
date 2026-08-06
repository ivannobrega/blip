export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowClassName,
}: {
  columns: { key: keyof T; label: string }[]
  rows: T[]
  /** Classe extra por linha — usada p.ex. pra destacar linhas em estado crítico. */
  rowClassName?: (row: T) => string
}) {
  return (
    <div className="-mx-6 overflow-x-auto px-6">
      <table className="w-full min-w-max text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th key={String(col.key)} className="whitespace-nowrap py-3 pr-8 text-sm font-medium text-text-muted">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={`border-b border-border last:border-0 hover:bg-background/50 ${rowClassName?.(row) ?? ''}`}
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="whitespace-nowrap py-3.5 pr-8 text-text">
                  {row[col.key] as React.ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
