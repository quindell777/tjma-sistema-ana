import { FileText, Plus, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Badge, BlurReveal, CopyButton } from '@/components/spell'
import { AnaPresence } from '@/components/three/AnaPresence'
import { cn } from '@/lib/cn'
import { formatTokens, type Conversation } from '@/data/conversations'
import { ChatComposer } from '@/pages/assistente/ChatComposer'
import { MessageView, TypingIndicator } from '@/pages/assistente/MessageView'
import { useAskFromState } from '../shared/useAskFromState'
import { useChat } from '../shared/useChat'

/** IDs de documentos citados na conversa (chips das linhas do tempo). */
function citedRefs(c: Conversation) {
  const refs = new Set<string>()
  for (const m of c.messages) for (const e of m.timeline ?? []) for (const it of e.items) for (const s of it) if (typeof s !== 'string') refs.add(s.ref)
  return [...refs]
}

/** Versão B — três colunas: histórico · conversa · contexto do processo. */
export function AssistenteTrilho() {
  const chat = useChat()
  const [query, setQuery] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  useAskFromState(chat.startWith)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [chat.active.messages.length, chat.typing, chat.activeId])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return chat.conversations.filter((c) => !q || `${c.title} ${c.preview}`.toLowerCase().includes(q))
  }, [chat.conversations, query])
  const refs = citedRefs(chat.active)
  const isEmpty = chat.active.messages.length === 0

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 px-8 pb-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_300px]">
      {/* Histórico — direto no fundo, sem cartão */}
      <aside className="hidden min-h-0 flex-col gap-3 lg:flex">
        <button onClick={chat.newConversation} className="flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 text-[15px] text-paper-white shadow-brand hover:bg-brand-700">
          <Plus size={16} /> Nova conversa
        </button>
        <label className="flex h-10 items-center gap-2 rounded-full bg-paper-white px-4 text-sm text-ash-gray shadow-hairline">
          <Search size={14} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar" aria-label="Buscar conversa" className="flex-1 bg-transparent text-ink-black outline-none" />
        </label>
        <ul className="-mx-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1">
          {list.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => chat.setActiveId(c.id)}
                className={cn(
                  'w-full rounded-card-sm px-4 py-3 text-left transition-colors',
                  c.id === chat.activeId ? 'bg-paper-white shadow-hairline' : 'hover:bg-paper-white/60',
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[15px] font-w450">{c.title}</span>
                  <span className="shrink-0 text-xs text-ash-gray">{c.updated}</span>
                </span>
                <span className="mt-0.5 block truncate text-sm text-slate-gray">{c.preview}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Conversa */}
      <section className="flex min-h-0 flex-col overflow-hidden rounded-card bg-paper-white shadow-hairline">
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-8 py-7">
          <div className="mx-auto flex max-w-[760px] flex-col gap-6">
            {isEmpty && !chat.typing && (
              <div className="flex flex-col items-center gap-2 py-16 text-center">
                <BlurReveal as="p" className="font-serif text-heading" speedReveal={2}>Como posso ajudar?</BlurReveal>
                <p className="max-w-md text-slate-gray">O contexto do processo aparece à direita conforme a conversa avança.</p>
              </div>
            )}
            {chat.active.messages.map((m) => <MessageView key={m.id} message={m} />)}
            {chat.typing && <TypingIndicator />}
          </div>
        </div>
        <div className="border-t border-line p-4">
          <div className="mx-auto max-w-[760px]">
            <ChatComposer onSend={(t) => chat.send(t)} disabled={chat.typing} />
          </div>
        </div>
      </section>

      {/* Contexto */}
      <aside className="hidden min-h-0 flex-col gap-4 overflow-y-auto xl:flex">
        <div className="flex flex-col items-center rounded-card bg-brand-900 px-6 pt-2 pb-6 text-center text-paper-white">
          <AnaPresence state={chat.anaState} size={150} />
          <p className="font-serif text-[22px] leading-tight">{chat.active.title}</p>
          <p className="mt-1 text-sm text-brand-100/80">
            {chat.anaState === 'thinking' ? 'Analisando…' : chat.anaState === 'responding' ? 'Respondendo…' : `${chat.active.messageCount} mensagens · ${chat.active.updated}`}
          </p>
        </div>

        <section className="rounded-card bg-paper-white p-5 shadow-hairline">
          <h3 className="text-xs tracking-wide text-ash-gray uppercase">Fontes ativas</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chat.active.tags.map((t) => <Badge key={t} variant="brand">{t}</Badge>)}
          </div>
        </section>

        <section className="rounded-card bg-paper-white p-5 shadow-hairline">
          <h3 className="text-xs tracking-wide text-ash-gray uppercase">Documentos citados</h3>
          {refs.length ? (
            <ul className="mt-2 flex flex-col">
              {refs.map((r) => (
                <li key={r} className="flex items-center gap-2 border-b border-line py-2 last:border-0">
                  <FileText size={15} className="text-brand-600" />
                  <code className="flex-1 font-mono text-[13px]">ID {r}</code>
                  <CopyButton value={r} size="sm" className="size-6 [&_svg]:size-3" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-gray">Nenhum documento citado ainda.</p>
          )}
        </section>

        <section className="rounded-card bg-paper-white p-5 shadow-hairline">
          <h3 className="flex justify-between text-xs tracking-wide text-ash-gray uppercase">
            Uso da conversa <span className="tabular-nums normal-case">≈ {formatTokens(chat.active.tokens)} / 200k</span>
          </h3>
          <div className="mt-3 h-2 rounded-full bg-mist-gray">
            <div className="h-2 rounded-full bg-brand-500 transition-[width]" style={{ width: `${Math.max(chat.usage, 1)}%` }} />
          </div>
        </section>
      </aside>
    </div>
  )
}
