import { Scale } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { cn } from '@/lib/cn'
import { hasWebGL, useReducedMotion } from './support'

const JusticeScaleScene = lazy(() => import('./JusticeScaleScene'))

function Fallback() {
  return (
    <span className="grid size-full place-items-center text-sky-100/80">
      <Scale size={140} strokeWidth={0.8} />
    </span>
  )
}

/** Balança da justiça em 3D, com alternativa estática sem WebGL. */
export function JusticeScale({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  return (
    <div role="img" aria-label="Balança da justiça" className={cn('size-full', className)}>
      {hasWebGL() ? (
        <Suspense fallback={<Fallback />}>
          <JusticeScaleScene reduced={reduced} />
        </Suspense>
      ) : (
        <Fallback />
      )}
    </div>
  )
}
