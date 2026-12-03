import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

export type Thinking = 'rapido' | 'equilibrado' | 'profundo'
export type Verbosity = 'curto' | 'longo'

export interface ResponseStyle {
  thinking: Thinking
  verbosity: Verbosity
}

export const DEFAULT_STYLE: ResponseStyle = { thinking: 'equilibrado', verbosity: 'curto' }

const thinkingOptions: { value: Thinking; label: string; hint: string }[] = [
  { value: 'rapido', label: 'Rápido', hint: 'Direto ao ponto, sem rodeios.' },
  { value: 'equilibrado', label: 'Equilibrado', hint: 'Raciocínio organizado, análise moderada.' },
  { value: 'profundo', label: 'Profundo', hint: 'Análise detalhada e bem fundamentada.' },
]

const verbosityOptions: { value: Verbosity; label: string; hint: string }[] = [
  { value: 'curto', label: 'Curto', hint: 'Respostas resumidas e diretas.' },
  { value: 'longo', label: 'Longo', hint: 'Respostas extensas e completas.' },
]

export const styleLabel = (s: ResponseStyle) =>
  `${thinkingOptions.find((o) => o.value === s.thinking)!.label} · ${verbosityOptions.find((o) => o.value === s.verbosity)!.label}`

function Option({ active, label, hint, onClick }: { active: boolean; label: string; hint: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex flex-col gap-1 rounded-card-sm border p-3 text-left transition-colors',
        active ? 'border-brand-300 bg-brand-50' : 'border-line hover:bg-fog-white',
      )}
    >
      <span className={cn('text-[15px] font-w480', active && 'text-brand-800')}>{label}</span>
      <span className="text-xs leading-snug text-slate-gray">{hint}</span>
    </button>
  )
}

interface Props {
  value: ResponseStyle
  onChange: (s: ResponseStyle) => void
  onClose: () => void
}

/** Popover "Como a IA responde" — vale para as próximas mensagens. */
export function StylePopover({ value, onChange, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div ref={ref} role="dialog" aria-label="Como a IA responde" className="absolute bottom-full left-0 z-20 mb-3 w-[420px] rounded-card-elevated bg-paper-white p-5 shadow-modal">
      <p className="font-serif text-[22px]">
        Como a <em>IA</em> responde
      </p>
      <p className="mt-1 text-sm text-slate-gray">Vale para as próximas mensagens, em qualquer conversa.</p>

      <p className="mt-5 mb-2 text-xs tracking-wide text-ash-gray uppercase">Pensamento</p>
      <div className="grid grid-cols-3 gap-2">
        {thinkingOptions.map((o) => (
          <Option key={o.value} {...o} active={value.thinking === o.value} onClick={() => onChange({ ...value, thinking: o.value })} />
        ))}
      </div>

      <p className="mt-5 mb-2 text-xs tracking-wide text-ash-gray uppercase">Verbosidade</p>
      <div className="grid grid-cols-2 gap-2">
        {verbosityOptions.map((o) => (
          <Option key={o.value} {...o} active={value.verbosity === o.value} onClick={() => onChange({ ...value, verbosity: o.value })} />
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <button onClick={() => onChange(DEFAULT_STYLE)} className="text-sm text-slate-gray hover:text-ink-black hover:underline">
          Voltar ao padrão
        </button>
      </div>
    </div>
  )
}
