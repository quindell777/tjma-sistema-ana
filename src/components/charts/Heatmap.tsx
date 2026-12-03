import { useState } from 'react'
import { blueRamp, sequential } from './palette'
import { Tooltip } from './Tooltip'
import { fmt, useWidth } from './utils'

interface Props {
  rows: string[]
  cols: string[]
  values: number[][]
  unit: string
}

/** Mapa de calor sequencial (um matiz, claro → escuro), 2px de superfície entre células. */
export function Heatmap({ rows, cols, values, unit }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null)
  const max = Math.max(...values.flat())
  const labelW = 40
  const cell = width > 0 ? (width - labelW) / cols.length : 0
  const cellH = 26

  return (
    <div>
      <div ref={ref} className="relative">
        {width > 0 && (
          <div role="grid" aria-label={`Volume de ${unit} por dia e hora`}>
            {rows.map((row, r) => (
              <div key={row} role="row" className="flex items-center" style={{ height: cellH + 2 }}>
                <span className="text-xs text-slate-gray" style={{ width: labelW }}>{row}</span>
                {cols.map((col, c) => {
                  const v = values[r][c]
                  const active = hover?.r === r && hover?.c === c
                  return (
                    <span
                      key={col}
                      role="gridcell"
                      tabIndex={0}
                      aria-label={`${row} ${col}: ${fmt(v)} ${unit}`}
                      onPointerEnter={() => setHover({ r, c })}
                      onPointerLeave={() => setHover(null)}
                      onFocus={() => setHover({ r, c })}
                      onBlur={() => setHover(null)}
                      className="block rounded-[4px] outline-none"
                      style={{
                        width: cell - 2,
                        height: cellH,
                        marginRight: 2,
                        background: sequential(v, max),
                        boxShadow: active ? 'inset 0 0 0 2px var(--color-ink-black)' : undefined,
                      }}
                    />
                  )
                })}
              </div>
            ))}
            <div className="flex" style={{ paddingLeft: labelW }}>
              {cols.map((col, c) => (
                <span key={col} className="text-center text-xs text-slate-gray" style={{ width: cell }}>
                  {c % 2 === 0 ? col : ''}
                </span>
              ))}
            </div>
          </div>
        )}
        {hover && (
          <Tooltip
            x={labelW + cell * hover.c + cell / 2}
            y={(cellH + 2) * hover.r + cellH}
            width={width}
            title={`${rows[hover.r]}, ${cols[hover.c]}`}
            rows={[{ color: sequential(values[hover.r][hover.c], max), label: unit, value: fmt(values[hover.r][hover.c]), shape: 'rect' }]}
          />
        )}
      </div>
      <div className="mt-3 flex items-center justify-end gap-2 text-xs text-slate-gray">
        Menos
        <span className="flex gap-0.5">
          {blueRamp.filter((_, i) => i % 2 === 0).map((c) => (
            <span key={c} className="h-2.5 w-4 rounded-[3px]" style={{ background: c }} />
          ))}
        </span>
        Mais
      </div>
    </div>
  )
}
