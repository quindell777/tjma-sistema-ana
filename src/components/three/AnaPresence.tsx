import { Component, lazy, Suspense, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { AnaMark } from './AnaMark'
import type { AnaState } from './AnaOrbScene'
import { hasWebGL, useReducedMotion } from './support'

const AnaOrbScene = lazy(() => import('./AnaOrbScene'))

/** Se o WebGL falhar em tempo de execução, cai para a esfera estática. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const labels: Record<AnaState, string> = {
  idle: 'ANA pronta',
  thinking: 'ANA analisando',
  responding: 'ANA respondendo',
}

/** Presença 3D da ANA, que reage ao estado da conversa. */
export function AnaPresence({ state = 'idle', size = 160, className }: { state?: AnaState; size?: number; className?: string }) {
  const reduced = useReducedMotion()
  const fallback = (
    <span className="grid size-full place-items-center">
      <AnaMark size={size * 0.62} pulse={state === 'thinking'} />
    </span>
  )
  return (
    <div role="img" aria-label={labels[state]} className={cn('relative shrink-0', className)} style={{ width: size, height: size }}>
      {hasWebGL() ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <AnaOrbScene state={state} reduced={reduced} />
          </Suspense>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}

export type { AnaState }
