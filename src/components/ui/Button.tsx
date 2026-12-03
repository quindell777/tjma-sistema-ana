import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'filled' | 'ghost' | 'soft' | 'plain'
type Size = 'md' | 'sm' | 'xs'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  active?: boolean
}

const variants: Record<Variant, string> = {
  /** Ação principal — azul ANA. */
  primary: 'bg-brand-600 text-paper-white border-brand-600 shadow-brand hover:bg-brand-700 hover:border-brand-700',
  /** Ação escura (Steep). */
  filled: 'bg-ink-black text-paper-white border-ink-black hover:bg-ink-black/90',
  /** Secundária em contorno. */
  ghost: 'bg-paper-white text-ink-black border-line hover:border-ink-black/30',
  /** Superfície cinza, sem borda. */
  soft: 'bg-mist-gray text-ink-black border-transparent hover:bg-[oklch(from_var(--color-mist-gray)_calc(l_-_0.03)_c_h)]',
  /** Só texto. */
  plain: 'bg-transparent text-slate-gray border-transparent hover:text-ink-black',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-base',
  sm: 'h-9 px-4 text-[15px]',
  xs: 'h-8 px-3 text-sm',
}

/** Pill button — sempre 9999px de raio. */
export function Button({ variant = 'primary', size = 'md', active, className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border font-normal whitespace-nowrap',
        'transition-colors disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        sizes[size],
        active && 'border-brand-300 bg-brand-50 text-brand-800',
        className,
      )}
      {...props}
    />
  )
}
