import { useLayoutEffect, useRef, useState } from 'react'

export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(el.getBoundingClientRect().width)
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

function niceStep(raw: number) {
  const exp = 10 ** Math.floor(Math.log10(raw))
  const f = raw / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * exp
}

/** Ticks "limpos" de 0 até ≥ max. */
export function niceTicks(max: number, count = 4) {
  if (max <= 0) return [0, 1]
  const step = niceStep(max / count)
  const ticks: number[] = []
  for (let v = 0; v < max + step * 0.999; v += step) ticks.push(Math.round(v * 1000) / 1000)
  return ticks
}

const full = new Intl.NumberFormat('pt-BR')
const compact = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 })

export const fmt = (n: number) => full.format(Math.round(n))
export const fmtCompact = (n: number) => (Math.abs(n) >= 10_000 ? compact.format(n) : full.format(Math.round(n)))
export const fmtPct = (n: number, digits = 0) => `${(n * 100).toFixed(digits).replace('.', ',')}%`

/** Retângulo com cantos arredondados só no topo (ponta do dado), quadrado na base. */
export function topRoundedRect(x: number, y: number, w: number, h: number, r = 4) {
  const rr = Math.max(0, Math.min(r, h, w / 2))
  return `M${x},${y + h}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${y + h}Z`
}
