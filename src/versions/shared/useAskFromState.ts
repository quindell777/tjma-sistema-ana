import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** Pergunta vinda de outra tela (Home, paleta, doca) via `navigate(..., { state: { ask } })`: envia uma vez. */
export function useAskFromState(onAsk: (text: string) => void) {
  const location = useLocation()
  const navigate = useNavigate()
  const done = useRef<string | null>(null)
  const ask = (location.state as { ask?: string } | null)?.ask

  useEffect(() => {
    if (!ask || done.current === location.key) return
    done.current = location.key
    onAsk(ask)
    navigate(location.pathname, { replace: true, state: null })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ask, location.key])
}
