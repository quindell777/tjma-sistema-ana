import { History, Plus, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BlurReveal } from '@/components/spell'
import { AnaPresence } from '@/components/three/AnaPresence'
import { cn } from '@/lib/cn'
import { formatTokens } from '@/data/conversations'
import { ChatComposer } from '@/pages/assistente/ChatComposer'
import { MessageView, TypingIndicator } from '@/pages/assistente/MessageView'
import { useAskFromState } from '../shared/useAskFromState'
import { useChat } from '../shared/useChat'

/** Versão C — conversa em tela cheia; histórico numa gaveta e a ANA no centro do topo. */
export function AssistenteConversa() {
  const chat = useChat()
  const [drawer, setDrawer] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isEmpty = chat.active.messages.length === 0
  useAskFromState(chat.startWith)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [chat.active.messages.length, chat.typing, chat.activeId])

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center justify-between px-6">
        <button onClick={() => setDrawer(true)} className="flex h-10 items-center gap-2 rounded-full bg-paper-white px-4 text-[15px] shadow-hairline hover:shadow-popover">
          <History size={16} /> Histórico
        </button>
        <div className="flex min-w-0 flex-col items-center">
          {!isEmpty && <AnaPresence state={chat.anaState} size={72} />}
          {!isEmpty && <p className="max-w-[40vw] truncate font-serif text-[20px] leading-tight">{chat.active.title}</p>}
        </div>
        <button onClick={chat.newConversation} className="flex h-10 items-center gap-2 rounded-full bg-brand-600 px-4 text-[15px] text-paper-white shadow-brand hover:bg-brand-700">
          <Plus size={16} /> Nova
        </button>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-[780px] flex-col gap-6 px-6 pt-6 pb-8">
          {isEmpty && !chat.typing && (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
              <AnaPresence state={chat.anaState} size={200} />
              <BlurReveal as="p" className="font-serif text-heading" speedReveal={2}>Como posso ajudar?</BlurReveal>
            </div>
          )}
          {chat.active.messages.map((m) => <MessageView key={m.id} message={m} />)}
          {chat.typing && <TypingIndicator />}
        </div>
      </div>

      {/* Compositor acima da doca */}
      <div className="shrink-0 px-6 pb-24">
        <div className="mx-auto max-w-[780px]">
          <ChatComposer onSend={(t) => chat.send(t)} disabled={chat.typing} />
        </div>
      </div>

      {/* Gaveta do histórico */}
      <div className={cn('fixed inset-0 z-[56] transition-opacity', drawer ? 'opacity-100' : 'pointer-events-none opacity-0')}>
        <div className="absolute inset-0 bg-brand-900/25" onClick={() => setDrawer(false)} />
        <aside
          aria-label="Histórico de conversas"
          className={cn(
            'absolute top-3 bottom-3 left-3 flex w-[360px] flex-col rounded-card bg-paper-white shadow-modal transition-transform duration-300',
            drawer ? 'translate-x-0' : '-translate-x-[110%]',
          )}
        >
          <header className="flex items-center justify-between px-6 pt-5 pb-3">
            <h2 className="font-serif text-[24px]">Conversas</h2>
            <button onClick={() => setDrawer(false)} aria-label="Fechar histórico" className="grid size-9 place-items-center rounded-full hover:bg-mist-gray"><X size={17} /></button>
          </header>
          <ul className="flex-1 overflow-y-auto px-3 pb-4">
            {chat.conversations.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                    chat.setActiveId(c.id)
                    setDrawer(false)
                  }}
                  className={cn('w-full rounded-card-sm px-4 py-3 text-left', c.id === chat.activeId ? 'bg-brand-50' : 'hover:bg-fog-white')}
                >
                  <span className="block truncate text-[15px] font-w450">{c.title}</span>
                  <span className="block truncate text-sm text-slate-gray">{c.preview}</span>
                  <span className="mt-1 block text-xs text-ash-gray">{c.updated} · ≈ {formatTokens(c.tokens)} tokens</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
