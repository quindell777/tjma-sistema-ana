/** Dados simulados do Painel de indicadores — determinísticos por (período, grau). */

export type RangeKey = '7d' | '30d' | '90d' | '12m'
export type GrauKey = 'todos' | '1' | '2'

export const ranges: { key: RangeKey; label: string; points: number; unit: 'day' | 'week' | 'month'; perPoint: number }[] = [
  { key: '7d', label: '7 dias', points: 7, unit: 'day', perPoint: 1 },
  { key: '30d', label: '30 dias', points: 30, unit: 'day', perPoint: 1 },
  { key: '90d', label: '90 dias', points: 13, unit: 'week', perPoint: 7 },
  { key: '12m', label: '12 meses', points: 12, unit: 'month', perPoint: 30 },
]

export const grauOptions: { key: GrauKey; label: string }[] = [
  { key: 'todos', label: 'Todos os graus' },
  { key: '1', label: '1º grau' },
  { key: '2', label: '2º grau' },
]

function rng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const GRAU_SHARE = { '1': 0.62, '2': 0.38 } as const

function xLabels(unit: 'day' | 'week' | 'month', points: number) {
  const today = new Date()
  return Array.from({ length: points }, (_, k) => {
    const back = points - 1 - k
    const d = new Date(today)
    if (unit === 'day') d.setDate(d.getDate() - back)
    if (unit === 'week') d.setDate(d.getDate() - back * 7)
    if (unit === 'month') d.setMonth(d.getMonth() - back)
    if (unit === 'month') return d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  })
}

export interface Indicadores {
  labels: string[]
  minutasGeradas: number[]
  minutasAssinadas: number[]
  tokens: { '1': number[]; '2': number[] }
  tools: { label: string; value: number }[]
  heatmap: number[][]
  acervo: { label: string; value: number }[]
  funnel: { label: string; value: number }[]
  units: { unidade: string; minutas: number; tempo: number; meta: number; atingido: number }[]
  stats: {
    processos: { value: number; prev: number; spark: number[] }
    minutas: { value: number; prev: number; spark: number[] }
    aceitacao: { value: number; prev: number; spark: number[] }
    tempo: { value: number; prev: number; spark: number[] }
    tokens: { value: number; prev: number; spark: number[] }
  }
}

export const heatRows = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
export const heatCols = Array.from({ length: 12 }, (_, i) => `${i + 8}h`)

export function getIndicadores(range: RangeKey, grau: GrauKey): Indicadores {
  const cfg = ranges.find((r) => r.key === range)!
  const seed = cfg.points * 97 + (grau === 'todos' ? 11 : grau === '1' ? 23 : 37)
  const r = rng(seed)
  const share = grau === 'todos' ? 1 : GRAU_SHARE[grau]
  const n = cfg.points
  const labels = xLabels(cfg.unit, n)

  // Minutas: base diária ~140 com tendência de alta e sazonalidade semanal
  const dayBase = 140 * share
  const minutasGeradas = labels.map((_, i) => {
    const trend = 1 + (i / n) * 0.22
    const weekly = cfg.unit === 'day' ? (([0, 6].includes((new Date().getDay() - (n - 1 - i) + 70) % 7) ? 0.35 : 1)) : 1
    return Math.round(dayBase * cfg.perPoint * trend * weekly * (0.86 + r() * 0.28))
  })
  const minutasAssinadas = minutasGeradas.map((g) => Math.round(g * (0.66 + r() * 0.14)))

  const tokFor = (s: number) => minutasGeradas.map((g) => Math.round((g / share) * s * (2600 + r() * 900)))
  const tokens = {
    '1': grau === '2' ? minutasGeradas.map(() => 0) : tokFor(GRAU_SHARE['1']),
    '2': grau === '1' ? minutasGeradas.map(() => 0) : tokFor(GRAU_SHARE['2']),
  }

  const totalMinutas = minutasGeradas.reduce((a, b) => a + b, 0)
  const toolsBase: [string, number][] = [
    ['ANA Minutadora', 1],
    ['Assistente ANA', 1.85],
    ['ANA Synapses', 0.72],
    ['Analisador em Lotes', 0.41],
    ['Multi-Agent', 0.33],
    ['Anonimizações', 0.27],
    ['JurisConsult', 0.19],
  ]
  const tools = toolsBase.map(([label, f]) => ({ label, value: Math.round(totalMinutas * f * (0.9 + r() * 0.2)) }))

  const heatmap = heatRows.map((_, d) =>
    heatCols.map((_, h) => {
      const hour = h + 8
      const dayF = d >= 5 ? 0.12 : d === 4 ? 0.8 : 1
      const hourF = hour === 12 || hour === 13 ? 0.55 : hour < 9 || hour > 18 ? 0.3 : hour <= 11 ? 1 : 0.85
      return Math.round(totalMinutas * 0.012 * dayF * hourF * (0.75 + r() * 0.5))
    }),
  )

  const acervoTotal = grau === '2' ? 31823 : grau === '1' ? 618 : 32441
  const acervoSplit = grau === '1' ? [0.48, 0.22, 0.12, 0.18] : [0.63, 0.3, 0.05, 0.02]
  const acervoLabels = grau === '1'
    ? ['Conclusos para decisão', 'Conclusos para despacho', 'Assinar / revisar', 'Outros']
    : ['Devolvidos à origem', 'Arquivo definitivo', 'Autos migrados', 'Outros']
  const acervo = acervoLabels.map((label, i) => ({ label, value: Math.round(acervoTotal * acervoSplit[i]) }))

  const solicitadas = Math.round(totalMinutas * 1.12)
  const funnel = [
    { label: 'Solicitadas', value: solicitadas },
    { label: 'Geradas', value: totalMinutas },
    { label: 'Revisadas', value: Math.round(totalMinutas * 0.86) },
    { label: 'Assinadas', value: minutasAssinadas.reduce((a, b) => a + b, 0) },
  ]

  const unitNames = [
    '12ª Vara da Fazenda Pública',
    '6ª Vara da Fazenda Pública',
    '3ª Câmara de Direito Privado',
    '1ª Câmara Criminal',
    'Turma Recursal Cível',
    '2ª Vara de Execuções Fiscais',
  ]
  const units = unitNames
    .filter((_, i) => grau === 'todos' || (grau === '1' ? [0, 1, 4, 5].includes(i) : [2, 3].includes(i)))
    .map((unidade) => {
      const meta = Math.round((totalMinutas / 6) * (0.9 + r() * 0.3))
      const atingido = 0.55 + r() * 0.55
      return { unidade, minutas: Math.round(meta * atingido), tempo: Math.round(6 + r() * 12), meta, atingido }
    })

  const spark = (base: number, vol: number) => Array.from({ length: 12 }, (_, i) => base * (0.82 + i * 0.018 + r() * vol))
  const processos = Math.round(totalMinutas * 2.4)
  const tokensTotal = [...tokens['1'], ...tokens['2']].reduce((a, b) => a + b, 0)
  const aceitacao = funnel[3].value / funnel[1].value
  const tempo = 9.5 + r() * 3

  return {
    labels,
    minutasGeradas,
    minutasAssinadas,
    tokens,
    tools,
    heatmap,
    acervo,
    funnel,
    units,
    stats: {
      processos: { value: processos, prev: processos * (0.84 + r() * 0.1), spark: spark(processos, 0.1) },
      minutas: { value: totalMinutas, prev: totalMinutas * (0.86 + r() * 0.1), spark: spark(totalMinutas, 0.12) },
      aceitacao: { value: aceitacao, prev: aceitacao - 0.02 - r() * 0.03, spark: spark(aceitacao, 0.05) },
      tempo: { value: tempo, prev: tempo * (1.06 + r() * 0.08), spark: spark(tempo, 0.15).reverse() },
      tokens: { value: tokensTotal, prev: tokensTotal * (0.9 + r() * 0.15), spark: spark(tokensTotal, 0.12) },
    },
  }
}
