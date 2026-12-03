import { useState } from 'react'
import { fmt, fmtPct } from './utils'

export interface BarItem {
  label: string
  value: number
}

/** Barras horizontais de uma série: ≤ 24px, ponta arredondada, valor na ponta, share no hover. */
export function BarList({ items, color, format = fmt }: { items: BarItem[]; color: string; format?: (n: number) => string }) {
  const [hover, setHover] = useState<string | null>(null)
  const sorted = [...items].sort((a, b) => b.value - a.value)
  const max = sorted[0]?.value ?? 1
  const total = items.reduce((a, b) => a + b.value, 0)

  return (
    <ul className="flex flex-col gap-1">
      {sorted.map((it) => {
        const active = hover === it.label
        return (
          <li
            key={it.label}
            tabIndex={0}
            onPointerEnter={() => setHover(it.label)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(it.label)}
            onBlur={() => setHover(null)}
            className="grid grid-cols-[148px_1fr] items-center gap-3 rounded-lg py-1.5 outline-none hover:bg-fog-white focus-visible:bg-fog-white"
          >
            <span className="truncate text-sm text-ink-black">{it.label}</span>
            <span className="flex items-center gap-2">
              <span
                className="h-4 rounded-r-[4px] transition-opacity"
                style={{ width: `${(it.value / max) * 78}%`, minWidth: 3, background: color, opacity: hover && !active ? 0.5 : 1 }}
              />
              <span className="text-sm font-w480 whitespace-nowrap tabular-nums">{format(it.value)}</span>
              {active && <span className="text-xs whitespace-nowrap text-slate-gray">{fmtPct(it.value / total)} do total</span>}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
