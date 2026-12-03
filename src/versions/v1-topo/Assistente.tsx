import { Check, ChevronDown, Plus, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Badge, BlurReveal } from '@/components/spell'
import { AnaPresence } from '@/components/three/AnaPresence'
import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { formatTokens } from '@/data/conversations'
import { ChatComposer } from '@/pages/assistente/ChatComposer'
import { MessageView, TypingIndicator } from '@/pages/assistente/MessageView'
import { useAskFromState } from '../shared/useAskFromState'
import { useChat, type Chat } from '../shared/useChat'

/** Histórico vira um seletor no título — a conversa ocupa a tela inteira. */
function ConversationPicker({ chat }: { chat: Chat }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const h = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [open])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return chat.conversations.filter((c) => !q || `${c.title} ${c.preview}`.toLowerCase().includes(q))
  }, [chat.conversations, query])

  return (
    <div ref={ref} className="relative min-w-0">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex max-w-full items-center gap-2 rounded-full py-1 pr-3 pl-1 hover:bg-mist-gray">
        <span className="truncate font-serif text-heading-sm">{chat.active.title}</span>
        <ChevronDown size={18} className={cn('shrink-0 text-slate-gray transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute top-12 left-0 z-30 w-[420px] rounded-card-elevated bg-paper-white p-2 shadow-modal">
          <label className="mb-1 flex h-10 items-center gap-2 rounded-full bg-mist-gray px-3.5 text-sm text-ash-gray">
            <Search size={14} />
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar conversa" aria-label="Buscar conversa" className="flex-1 bg-transparent text-ink-black outline-none" />
          </label>
          <ul className="max-h-[360px] overflow-y-auto">
            {list.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                    chat.setActiveId(c.id)
                    setOpen(false)
                  }}
                  className="flex w-full items-start gap-3 rounded-card-sm px-3 py-2.5 text-left hover:bg-fog-white"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-w450">{c.title}</span>
                    <span className="block truncate text-sm text-slate-gray">{c.preview}</span>
                  </span>
                  <span className="shrink-0 text-xs text-ash-gray">{c.updated}</span>
                  {c.id === chat.activeId && <Check size={15} className="mt-0.5 shrink-0 text-brand-600" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function AssistenteTopo() {
  const chat = useChat()
  const scrollRef = useRef<HTMLDivElement>(null)
  const isEmpty = chat.active.messages.length === 0
  useAskFromState(chat.startWith)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [chat.active.messages.length, chat.typing, chat.activeId])

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-paper-white">
      <header className="shrink-0 border-b border-line">
        <div className="mx-auto flex max-w-[920px] items-center gap-3 px-6 py-3">
          <AnaPresence state={chat.anaState} size={44} className="-my-1 shrink-0" />
          <ConversationPicker chat={chat} />
          <div className="ml-auto flex shrink-0 items-center gap-3">
            <span className="hidden text-xs text-ash-gray tabular-nums md:inline">≈ {formatTokens(chat.active.tokens)} / 200k</span>
            <Button size="sm" onClick={chat.newConversation}><Plus size={15} /> Nova</Button>
          </div>
        </div>
        <div className="h-0.5 bg-mist-gray">
          <div className="h-0.5 bg-brand-500 transition-[width]" style={{ width: `${Math.max(chat.usage, 0.5)}%` }} />
        </div>
      </header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-[920px] flex-col gap-6 px-6 py-8">
          {isEmpty && !chat.typing ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <AnaPresence state={chat.anaState} size={180} />
              <BlurReveal as="p" className="font-serif text-heading" speedReveal={2}>Como posso ajudar?</BlurReveal>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {['Triagem dos conclusos para decisão', 'Minuta de despacho inicial', 'Linha do tempo de um processo'].map((s) => (
                  <button key={s} onClick={() => chat.send(s)} className="h-9 rounded-full border border-line px-4 text-sm text-slate-gray hover:border-brand-300 hover:text-brand-800">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1">
              {chat.active.tags.map((t) => <Badge key={t} variant="brand">{t}</Badge>)}
            </div>
          )}
          {chat.active.messages.map((m) => <MessageView key={m.id} message={m} />)}
          {chat.typing && <TypingIndicator />}
        </div>
      </div>

      <div className="shrink-0 bg-gradient-to-t from-paper-white via-paper-white to-transparent pb-5">
        <div className="mx-auto max-w-[920px] px-6">
          <ChatComposer onSend={(t) => chat.send(t)} disabled={chat.typing} />
        </div>
      </div>
    </div>
  )
}
