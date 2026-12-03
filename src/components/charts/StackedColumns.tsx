import { useState } from 'react'
import { ink } from './palette'
import { Tooltip } from './Tooltip'
import { fmt, fmtCompact, niceTicks, topRoundedRect, useWidth } from './utils'

export interface ColumnSeries {
  key: string
  label: string
  color: string
  values: number[]
}

interface Props {
  labels: string[]
  series: ColumnSeries[]
  height?: number
  format?: (n: number) => string
  ariaLabel: string
}

const M = { l: 52, r: 8, t: 22, b: 30 }
const GAP = 2

/** Colunas empilhadas: ≤ 24px, 2px de superfície entre segmentos, ponta arredondada só no topo. */
export function StackedColumns({ labels, series, height = 260, format = fmt, ariaLabel }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const n = labels.length
  const iw = Math.max(0, width - M.l - M.r)
  const ih = height - M.t - M.b
  const totals = labels.map((_, i) => series.reduce((a, s) => a + s.values[i], 0))
  const ticks = niceTicks(Math.max(...totals))
  const yMax = ticks[ticks.length - 1]
  const band = iw / n
  const colW = Math.min(24, band * 0.62)
  const h = (v: number) => (v / yMax) * ih
  const base = M.t + ih
  const xStep = Math.max(1, Math.ceil(n / 8))
  const peak = totals.indexOf(Math.max(...totals))

  return (
    <div ref={ref} className="relative w-full">
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label={ariaLabel} className="block overflow-visible">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + iw} y1={base - h(t)} y2={base - h(t)} stroke={t === 0 ? ink.baseline : ink.grid} />
              <text x={M.l - 10} y={base - h(t)} dy="0.32em" textAnchor="end" fontSize={12} fill={ink.secondary} className="tabular-nums">
                {fmtCompact(t)}
              </text>
            </g>
          ))}

          {labels.map((label, i) => {
            const cx = M.l + band * i + band / 2
            const x0 = cx - colW / 2
            let acc = 0
            const visible = series.filter((s) => s.values[i] > 0)
            return (
              <g
                key={label + i}
                tabIndex={0}
                role="graphics-symbol"
                aria-label={`${label}: ${series.map((s) => `${s.label} ${format(s.values[i])}`).join(', ')}`}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="outline-none"
              >
                <rect x={M.l + band * i} y={M.t} width={band} height={ih} fill="transparent" />
                {series.map((s) => {
                  const v = s.values[i]
                  if (v <= 0) return null
                  const segH = h(v)
                  const isFirst = visible[0] === s
                  const isTop = visible[visible.length - 1] === s
                  const y0 = base - acc - segH
                  acc += segH
                  const drawH = Math.max(0, segH - (isFirst ? 0 : GAP))
                  const fill = hover === i ? s.color : s.color
                  return isTop ? (
                    <path key={s.key} d={topRoundedRect(x0, y0, colW, drawH)} fill={fill} opacity={hover === null || hover === i ? 1 : 0.55} />
                  ) : (
                    <rect key={s.key} x={x0} y={y0} width={colW} height={drawH} fill={fill} opacity={hover === null || hover === i ? 1 : 0.55} />
                  )
                })}
                {i === peak && (
                  <text x={cx} y={base - h(totals[i]) - 7} textAnchor="middle" fontSize={12} fontWeight={500} fill={ink.primary}>
                    {fmtCompact(totals[i])}
                  </text>
                )}
                {i % xStep === 0 && (
                  <text x={cx} y={height - 8} textAnchor="middle" fontSize={12} fill={ink.secondary}>
                    {label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      )}
      {hover !== null && (
        <Tooltip
          x={M.l + band * hover + band / 2}
          y={M.t}
          width={width}
          title={labels[hover]}
          rows={[...series].reverse().map((s) => ({ color: s.color, label: s.label, value: format(s.values[hover]), shape: 'rect' as const }))}
          footer={<>Total <strong className="font-w480 text-ink-black">{format(totals[hover])}</strong></>}
        />
      )}
    </div>
  )
}
