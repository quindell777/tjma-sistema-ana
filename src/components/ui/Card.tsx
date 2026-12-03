import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'neutral' | 'accent' | 'white' | 'artifact'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone
}

const tones: Record<Tone, string> = {
  /** Cartão padrão: plano, sem sombra. */
  neutral: 'bg-mist-gray rounded-card',
  /** Destaque editorial — no máximo um por página: azul-claro com tinta azul-escura. */
  accent: 'bg-brand-50 text-brand-900 rounded-card',
  /** Superfície branca com borda hairline (para fundos fog/mist). */
  white: 'bg-paper-white border border-hairline rounded-card',
  /** Artefato flutuante de produto — o único com elevação. */
  artifact: 'bg-paper-white rounded-card-elevated shadow-artifact',
}

export function Card({ tone = 'neutral', className, ...props }: CardProps) {
  return <div className={cn(tones[tone], 'p-5', className)} {...props} />
}
