import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ink } from './palette'
import { Tooltip } from './Tooltip'
import { fmt, fmtCompact, niceTicks, useWidth } from './utils'

export interface LineSeries {
  key: string
  label: string
  color: string
  values: number[]
}

interface Props {
  labels: string[]
  series: LineSeries[]
  height?: number
  format?: (n: number) => string
  ariaLabel: string
}

const M = { l: 52, r: 104, t: 14, b: 30 }

/** Linhas 2px, crosshair que encaixa no X mais próximo, um tooltip com todas as séries. */
export function LineChart({ labels, series, height = 280, format = fmt, ariaLabel }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [idx, setIdx] = useState<number | null>(null)
  const n = labels.length
  const iw = Math.max(0, width - M.l - M.r)
  const ih = height - M.t - M.b
  const ticks = niceTicks(Math.max(...series.flatMap((s) => s.values)))
  const yMax = ticks[ticks.length - 1]
  const x = (i: number) => M.l + (n <= 1 ? iw / 2 : (i * iw) / (n - 1))
  const y = (v: number) => M.t + ih - (v / yMax) * ih
  const xStep = Math.max(1, Math.ceil(n / 7))

  // Rótulos finais: só quando as séries se separam na borda direita.
  const ends = series.map((s) => ({ s, y: y(s.values[n - 1]) })).sort((a, b) => a.y - b.y)
  const endLabelsFit = ends.every((e, i) => i === 0 || e.y - ends[i - 1].y >= 30)

  function onMove(e: PointerEvent<SVGRectElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - rect.left
    setIdx(Math.max(0, Math.min(n - 1, Math.round((px / rect.width) * (n - 1)))))
  }

  function onKey(e: KeyboardEvent<SVGSVGElement>) {
    if (e.key === 'ArrowRight') setIdx((i) => Math.min(n - 1, (i ?? -1) + 1))
    if (e.key === 'ArrowLeft') setIdx((i) => Math.max(0, (i ?? n) - 1))
    if (e.key === 'Escape') setIdx(null)
  }

  return (
    <div ref={ref} className="relative w-full">
      {width > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={ariaLabel}
          tabIndex={0}
          onKeyDown={onKey}
          onBlur={() => setIdx(null)}
          className="block overflow-visible focus-visible:outline-offset-4"
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + iw} y1={y(t)} y2={y(t)} stroke={t === 0 ? ink.baseline : ink.grid} />
              <text x={M.l - 10} y={y(t)} dy="0.32em" textAnchor="end" fontSize={12} fill={ink.secondary} className="tabular-nums">
                {fmtCompact(t)}
              </text>
            </g>
          ))}
          {labels.map((l, i) =>
            i % xStep === 0 ? (
              <text key={l + i} x={x(i)} y={height - 8} textAnchor="middle" fontSize={12} fill={ink.secondary}>
                {l}
              </text>
            ) : null,
          )}

          {series.length === 1 && (
            <path
              d={`M${x(0)},${y(0)}${series[0].values.map((v, i) => `L${x(i)},${y(v)}`).join('')}L${x(n - 1)},${y(0)}Z`}
              fill={series[0].color}
              opacity={0.1}
            />
          )}
          {series.map((s) => (
            <path
              key={s.key}
              d={s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* Crosshair */}
          {idx !== null && (
            <g>
              <line x1={x(idx)} x2={x(idx)} y1={M.t} y2={M.t + ih} stroke={ink.baseline} />
              {series.map((s) => (
                <circle key={s.key} cx={x(idx)} cy={y(s.values[idx])} r={4.5} fill={s.color} stroke="#fff" strokeWidth={2} />
              ))}
            </g>
          )}

          {/* Pontos finais + rótulos diretos */}
          {series.map((s) => (
            <circle key={s.key} cx={x(n - 1)} cy={y(s.values[n - 1])} r={4} fill={s.color} stroke="#fff" strokeWidth={2} />
          ))}
          {endLabelsFit &&
            series.map((s) => (
              <g key={s.key}>
                <text x={x(n - 1) + 12} y={y(s.values[n - 1]) - 6} fontSize={13} fontWeight={500} fill={ink.primary} className="tabular-nums">
                  {format(s.values[n - 1])}
                </text>
                <text x={x(n - 1) + 12} y={y(s.values[n - 1]) + 10} fontSize={12} fill={ink.secondary}>
                  {s.label}
                </text>
              </g>
            ))}

          <rect
            x={M.l}
            y={M.t}
            width={iw}
            height={ih}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setIdx(null)}
          />
        </svg>
      )}
      {idx !== null && (
        <Tooltip
          x={x(idx)}
          y={M.t}
          width={width}
          title={labels[idx]}
          rows={series.map((s) => ({ color: s.color, label: s.label, value: format(s.values[idx]) }))}
        />
      )}
    </div>
  )
}
