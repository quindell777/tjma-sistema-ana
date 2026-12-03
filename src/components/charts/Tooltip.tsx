import type { ReactNode } from 'react'

export interface TooltipRow {
  color: string
  label: string
  value: string
  shape?: 'line' | 'rect'
  muted?: boolean
}

/** Tooltip: o valor lidera (forte), o nome da série segue (secundário). */
export function Tooltip({ x, y, width, title, rows, footer }: {
  x: number
  y: number
  width: number
  title: string
  rows: TooltipRow[]
  footer?: ReactNode
}) {
  const flip = x > width - 200
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 min-w-[160px] rounded-xl bg-paper-white px-3 py-2.5 shadow-popover"
      style={{ left: x, top: y, transform: `translate(${flip ? 'calc(-100% - 12px)' : '12px'}, 0)` }}
    >
      <p className="mb-1.5 text-xs text-slate-gray">{title}</p>
      <ul className="flex flex-col gap-1">
        {rows.map((r) => (
          <li key={r.label} className={r.muted ? 'opacity-50' : undefined}>
            <span className="flex items-center gap-2">
              {r.shape === 'rect' ? (
                <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: r.color }} />
              ) : (
                <span className="h-0.5 w-3 shrink-0 rounded-full" style={{ background: r.color }} />
              )}
              <span className="text-[15px] font-w480 text-ink-black tabular-nums">{r.value}</span>
              <span className="text-sm text-slate-gray">{r.label}</span>
            </span>
          </li>
        ))}
      </ul>
      {footer && <div className="mt-1.5 border-t border-line pt-1.5 text-xs text-slate-gray">{footer}</div>}
    </div>
  )
}
