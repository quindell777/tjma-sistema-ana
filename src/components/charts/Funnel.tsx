import { useState } from 'react'
import { ordinalBlue } from './palette'
import { fmt, fmtPct } from './utils'

export interface Stage {
  label: string
  value: number
}

/** Funil com rampa ordinal azul: etapas posteriores mais escuras; conversão entre etapas. */
export function Funnel({ stages }: { stages: Stage[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const max = stages[0]?.value ?? 1
  return (
    <ol className="flex flex-col">
      {stages.map((s, i) => (
        <li key={s.label} className="flex flex-col">
          {i > 0 && (
            <span className="my-1 ml-1 text-xs text-slate-gray">
              ↓ {fmtPct(s.value / stages[i - 1].value)} avançaram
            </span>
          )}
          <div
            tabIndex={0}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            className="flex flex-col gap-1.5 rounded-lg outline-none"
          >
            <span className="flex items-baseline justify-between text-sm">
              <span>{s.label}</span>
              <span className="font-w480 tabular-nums">
                {fmt(s.value)}
                {hover === i && <span className="ml-2 text-xs font-normal text-slate-gray">{fmtPct(s.value / max)} do início</span>}
              </span>
            </span>
            <span className="h-5 w-full rounded-[4px] bg-fog-white">
              <span
                className="block h-5 rounded-r-[4px] transition-opacity"
                style={{ width: `${(s.value / max) * 100}%`, background: ordinalBlue[i % ordinalBlue.length], opacity: hover !== null && hover !== i ? 0.6 : 1 }}
              />
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}
