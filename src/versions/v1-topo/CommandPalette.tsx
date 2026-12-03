import { ArrowRight, MessageCircle, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Kbd } from '@/components/spell'
import { cn } from '@/lib/cn'
import { mainNav } from '@/data/navigation'

/** Paleta de comandos (Ctrl K): navega pelos módulos ou leva a pergunta direto para a ANA. */
export function CommandPalette({ base, open, onClose }: { base: string; open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    const nav = mainNav.filter((n) => !q || n.label.toLowerCase().includes(q))
    return [
      ...(q ? [{ key: 'ask', label: `Perguntar à ANA: “${query.trim()}”`, icon: MessageCircle, go: () => navigate(`${base}/assistente`, { state: { ask: query.trim() } }) }] : []),
      ...nav.map((n) => ({ key: n.path, label: n.label, icon: n.icon, go: () => navigate(`${base}${n.path}`) })),
    ]
  }, [query, base, navigate])

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  if (!open) return null

  function run(i: number) {
    items[i]?.go()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-brand-900/25 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-label="Buscar ou perguntar"
        className="w-full max-w-[620px] overflow-hidden rounded-card-elevated bg-paper-white shadow-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search size={18} className="text-ash-gray" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') setIndex((i) => Math.min(items.length - 1, i + 1))
              if (e.key === 'ArrowUp') setIndex((i) => Math.max(0, i - 1))
              if (e.key === 'Enter') run(index)
            }}
            placeholder="Ir para um módulo ou perguntar à ANA…"
            className="h-14 flex-1 bg-transparent text-body outline-none"
            aria-label="Buscar"
          />
          <Kbd keys={['Esc']} />
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {items.map((it, i) => (
            <li key={it.key}>
              <button
                onMouseEnter={() => setIndex(i)}
                onClick={() => run(i)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-card-sm px-3 py-2.5 text-left text-[15px]',
                  i === index ? 'bg-brand-50 text-brand-800' : 'text-ink-black',
                )}
              >
                <it.icon size={17} strokeWidth={1.7} className={i === index ? 'text-brand-600' : 'text-slate-gray'} />
                <span className="flex-1 truncate">{it.label}</span>
                {i === index && <ArrowRight size={15} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
