import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  arrow?: boolean
  muted?: boolean
}

/** Link de texto: sem sublinhado em repouso, seta → como affordance. */
export function TextLink({ arrow = true, muted, className, children, ...props }: TextLinkProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center gap-1 text-base no-underline underline-offset-4 hover:underline',
        muted ? 'text-slate-gray' : 'text-ink-black',
        className,
      )}
      {...props}
    >
      {children}
      {arrow && <span aria-hidden>→</span>}
    </a>
  )
}
