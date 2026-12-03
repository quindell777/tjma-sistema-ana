import { cn } from '@/lib/cn'

/**
 * Versão estática (CSS) da presença da ANA — usada nos avatares pequenos, onde abrir
 * vários contextos WebGL seria desperdício. Mesma esfera azul da cena 3D.
 */
export function AnaMark({ size = 36, pulse = false, className }: { size?: number; pulse?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('relative inline-block shrink-0 rounded-full', pulse && 'motion-safe:animate-pulse', className)}
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle at 32% 28%, #ffffff 0%, var(--color-sky-100) 12%, var(--color-sky-400) 38%, var(--color-brand-600) 68%, var(--color-brand-900) 100%)',
        boxShadow:
          'inset -2px -3px 6px oklch(from var(--color-brand-900) l c h / 0.45), 0 2px 8px -2px oklch(from var(--color-brand-600) l c h / 0.5)',
      }}
    />
  )
}
