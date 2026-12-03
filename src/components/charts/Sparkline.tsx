import { ink, series as seriesColors } from './palette'

/** Sparkline de 12 pontos no matiz de de-ênfase; o período atual no acento. */
export function Sparkline({ values, width = 120, height = 36 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = 4
  const x = (i: number) => pad + (i * (width - pad * 2)) / (values.length - 1)
  const y = (v: number) => pad + (height - pad * 2) * (1 - (max === min ? 0.5 : (v - min) / (max - min)))
  const last = values.length - 1
  return (
    <svg width={width} height={height} aria-hidden className="block overflow-visible">
      <path
        d={values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')}
        fill="none"
        stroke={ink.deEmphasis}
        strokeWidth={1.75}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={x(last)} cy={y(values[last])} r={4} fill={seriesColors.blue} stroke="#fff" strokeWidth={2} />
    </svg>
  )
}
