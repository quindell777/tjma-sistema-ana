import { BarChart3, Table2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface TableData {
  columns: string[]
  rows: (string | number)[][]
}

interface Props {
  title: string
  subtitle?: string
  legend?: ReactNode
  table?: TableData
  className?: string
  children: ReactNode
}

/** Cartão de gráfico com alternância Gráfico / Tabela (a tabela garante acesso sem cor nem hover). */
export function ChartCard({ title, subtitle, legend, table, className, children }: Props) {
  const [view, setView] = useState<'chart' | 'table'>('chart')
  return (
    <section className={cn('flex min-w-0 flex-col rounded-card border border-line bg-paper-white p-6', className)}>
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[17px] font-w480">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-slate-gray">{subtitle}</p>}
        </div>
        {table && (
          <div role="tablist" aria-label="Visualização" className="flex shrink-0 rounded-full bg-mist-gray p-0.5">
            {([
              ['chart', BarChart3, 'Gráfico'],
              ['table', Table2, 'Tabela'],
            ] as const).map(([key, Icon, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={view === key}
                aria-label={label}
                title={label}
                onClick={() => setView(key)}
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  view === key ? 'bg-paper-white text-ink-black shadow-popover' : 'text-slate-gray hover:text-ink-black',
                )}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        )}
      </header>
      {legend && view === 'chart' && <div className="mt-4">{legend}</div>}
      <div className="mt-5 flex-1">
        {view === 'chart' || !table ? (
          children
        ) : (
          <div className="max-h-[320px] overflow-auto rounded-card-sm border border-line">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-fog-white text-left text-slate-gray">
                <tr>
                  {table.columns.map((c, i) => (
                    <th key={c} className={cn('px-3 py-2 font-normal', i > 0 && 'text-right')}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r, ri) => (
                  <tr key={ri} className="border-t border-line">
                    {r.map((cell, ci) => (
                      <td key={ci} className={cn('px-3 py-2', ci > 0 && 'text-right tabular-nums')}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
