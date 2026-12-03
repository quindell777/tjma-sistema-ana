export interface LegendItem {
  label: string
  color: string
  shape?: 'line' | 'rect'
}

/** Legenda — sempre presente com ≥ 2 séries; o texto usa tinta de texto, nunca a cor da série. */
export function Legend({ items }: { items: LegendItem[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2 text-sm text-slate-gray">
          {it.shape === 'line' ? (
            <span className="h-0.5 w-3.5 rounded-full" style={{ background: it.color }} />
          ) : (
            <span className="size-2.5 rounded-[3px]" style={{ background: it.color }} />
          )}
          {it.label}
        </li>
      ))}
    </ul>
  )
}
