/**
 * Paleta de dados — azuis harmônicos (azul profundo → azul-céu → índigo), sem laranja.
 * Validada com o validador do skill dataviz (light, superfície #ffffff), pares adjacentes:
 * CVD ΔE ≥ 18.9, visão normal ΔE ≥ 20.0. Use SEMPRE nesta ordem (a ordem é o mecanismo de segurança).
 * O 3º tom (índigo) só pode ficar adjacente ao azul-céu — nunca vizinho do azul profundo.
 * O azul-céu fica < 3:1 de contraste → todo gráfico tem legenda/rótulos + visão em tabela.
 */
export const series = {
  blue: '#1d6fb8',
  sky: '#4cb3e8',
  indigo: '#6d5fdc',
} as const

/** Rampa sequencial (azul, claro → escuro). */
export const blueRamp = [
  '#cce3fd', '#b6d5f8', '#9dc8f7', '#84b9f3', '#6aabf1', '#519ced', '#338ced',
  '#257de0', '#2370cd', '#1b64be', '#1757ac', '#0f4a96', '#0e3d7e',
]

/** Passos ordinais (funil): o mais claro ainda passa 2:1 contra o branco. */
export const ordinalBlue = ['#84b9f3', '#338ced', '#1b64be', '#0e3d7e']

export const status = {
  good: '#1aa04f',
  /** Atenção em azul-céu (sem laranja/amarelo na interface) — distinto do verde e do vermelho. */
  warning: '#4cb3e8',
  critical: '#dc3c3d',
} as const

export const ink = {
  primary: '#222b33',
  secondary: '#5f6873',
  grid: '#ececec',
  baseline: '#c2c2c2',
  deltaGood: '#137a3c',
  deltaBad: '#c22f30',
  neutral: '#b7bac2',
  deEmphasis: '#c4c7ce',
  /** Linha do gráfico no cartão de destaque (azul-escuro da marca). */
  hero: '#1e6b9a',
}

export function sequential(v: number, max: number) {
  if (max <= 0) return blueRamp[0]
  return blueRamp[Math.round((v / max) * (blueRamp.length - 1))]
}

/** Texto dentro de um preenchimento: branco ou quase-preto pela luminância. */
export function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return L > 0.36 ? '#0b0b0b' : '#ffffff'
}
