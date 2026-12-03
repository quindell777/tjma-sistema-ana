import { History, PanelLeftClose } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge, LabelInput } from '@/components/spell'
import { cn } from '@/lib/cn'
import { formatTokens, type Conversation } from '@/data/conversations'

interface Props {
  conversations: Conversation[]
  activeId: string
  onSelect: (id: string) => void
  onClose: () => void
}

export function ConversationList({ conversations, activeId, onSelect, onClose }: Props) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return conversations
    return conversations.filter((c) => `${c.title} ${c.preview} ${c.tags.join(' ')}`.toLowerCase().includes(q))
  }, [conversations, query])

  return (
    <aside className="flex w-[320px] shrink-0 flex-col overflow-hidden rounded-card border border-line bg-paper-white">
      <header className="flex items-center justify-between px-5 pt-5">
        <h2 className="flex items-center gap-2 font-serif text-[22px]">
          <History size={18} strokeWidth={1.75} className="text-brand-600" /> Conversas
        </h2>
        <button onClick={onClose} aria-label="Ocultar conversas" className="grid size-8 place-items-center rounded-full text-slate-gray hover:bg-mist-gray hover:text-ink-black">
          <PanelLeftClose size={16} />
        </button>
      </header>

      <div className="mx-5 mt-5">
        <LabelInput
          label="Buscar por título, CNJ ou palavra-chave"
          placeholder=" "
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3">
        {filtered.map((c) => {
          const active = c.id === activeId
          return (
            <li key={c.id}>
              <button
                onClick={() => onSelect(c.id)}
                className={cn(
                  'w-full rounded-card-sm border px-4 py-3 text-left transition-colors',
                  active ? 'border-brand-200 bg-brand-50' : 'border-transparent hover:bg-fog-white',
                )}
              >
                <p className="truncate text-[15px] font-w480">{c.title}</p>
                <p className="truncate text-sm text-slate-gray">{c.preview}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {c.tags.slice(0, 4).map((t) => (
                    <Badge key={t} size="sm" variant={active ? 'outline' : 'default'}>{t}</Badge>
                  ))}
                  {c.tags.length > 4 && (
                    <Badge size="sm" variant={active ? 'outline' : 'default'} title={c.tags.slice(4).join(', ')}>
                      +{c.tags.length - 4}
                    </Badge>
                  )}
                </div>
                <p className="mt-2 text-xs text-ash-gray">
                  {c.messageCount} mensagens · {formatTokens(c.tokens)} tokens · {c.updated}
                </p>
              </button>
            </li>
          )
        })}
        {!filtered.length && <li className="px-4 py-10 text-center text-sm text-slate-gray">Nenhuma conversa encontrada.</li>}
      </ul>
    </aside>
  )
}
