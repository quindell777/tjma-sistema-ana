import { useState } from 'react'
import { inkOn } from './palette'
import { Legend } from './Legend'
import { fmt, fmtPct, useWidth } from './utils'

export interface Part {
  label: string
  value: number
  color: string
}

/** Barra segmentada alta (28px): um todo dividido em partes, share impresso dentro quando cabe. */
export function SegmentedBar({ parts, legend = true }: { parts: Part[]; legend?: boolean }) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<string | null>(null)
  const total = parts.reduce((a, p) => a + p.value, 0)
  const visible = parts.filter((p) => p.value > 0)
  const usable = width - 2 * (visible.length - 1)
  const active = parts.find((p) => p.label === hover)

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={ref}
        role="img"
        aria-label={parts.map((p) => `${p.label}: ${fmt(p.value)} (${fmtPct(p.value / total)})`).join('; ')}
        className="flex h-7 gap-0.5"
      >
        {visible.map((p) => {
          const w = (p.value / total) * usable
          const text = fmtPct(p.value / total)
          const fits = w > text.length * 7.5 + 16
          return (
            <span
              key={p.label}
              tabIndex={0}
              onPointerEnter={() => setHover(p.label)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(p.label)}
              onBlur={() => setHover(null)}
              className="flex h-7 items-center rounded-[4px] px-2 text-xs font-w480 outline-none transition-opacity"
              style={{ width: w, background: p.color, color: inkOn(p.color), opacity: hover && hover !== p.label ? 0.55 : 1 }}
            >
              {fits ? text : ''}
            </span>
          )
        })}
      </div>
      <p className="h-5 text-sm text-slate-gray" aria-live="polite">
        {active ? (
          <>
            <strong className="font-w480 text-ink-black">{fmt(active.value)}</strong> {active.label} · {fmtPct(active.value / total, 1)}
          </>
        ) : (
          <>Passe o mouse em uma parte para ver o detalhe.</>
        )}
      </p>
      {legend && <Legend items={parts.map((p) => ({ label: p.label, color: p.color }))} />}
    </div>
  )
}
