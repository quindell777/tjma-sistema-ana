import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Size = 'display' | 'lg' | 'md'
type Tag = 'h1' | 'h2' | 'h3'

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  size?: Size
  as?: Tag
}

const sizes: Record<Size, string> = {
  display: 'text-[56px] tracking-[-0.025em] md:text-display',
  lg: 'text-[44px] md:text-heading-lg',
  md: 'text-[34px] md:text-heading',
}

/** Serif (Signifier) sempre em peso 400. Use <em> para a frase em itálico. */
export function Heading({ size = 'lg', as: Tag = 'h2', className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn('font-serif font-normal leading-[1.1] text-ink-black md:leading-[1.15] [&_em]:italic', sizes[size], className)}
      {...props}
    />
  )
}

/** Subtítulo em sans (26px, peso 450). */
export function Subheading({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-heading-sm font-w450', className)} {...props} />
}
