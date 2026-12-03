import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-page px-6', className)} {...props} />
}

type Bg = 'paper' | 'fog' | 'mist'
const bgs: Record<Bg, string> = { paper: 'bg-paper-white', fog: 'bg-fog-white', mist: 'bg-mist-gray' }

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  bg?: Bg
}

/** Seção com respiro de 80px vertical, alternando paper/fog. */
export function Section({ bg = 'paper', className, children, ...props }: SectionProps) {
  return (
    <section className={cn('py-section', bgs[bg], className)} {...props}>
      <Container>{children}</Container>
    </section>
  )
}
