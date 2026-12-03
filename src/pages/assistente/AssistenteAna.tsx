import { CircleHelp, History, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Badge, BlurReveal } from '@/components/spell'
import { AnaPresence, type AnaState } from '@/components/three/AnaPresence'
import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { formatTokens, seedConversations, TOKEN_LIMIT, type Conversation, type Message } from '@/data/conversations'
import { ChatComposer } from './ChatComposer'
import { ConversationList } from './ConversationList'
import { MessageView, TypingIndicator } from './MessageView'

const uid = () => Math.random().toString(36).slice(2, 10)
const estimateTokens = (text: string) => Math.ceil(text.length / 4)

export function AssistenteAna() {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations)
  const [activeId, setActiveId] = useState(seedConversations[0].id)
  const [listOpen, setListOpen] = useState(true)
  const [typing, setTyping] = useState(false)
  const [responding, setResponding] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0]

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [active.messages.length, typing, activeId])

  function append(id: string, message: Message) {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              messages: [...c.messages, message],
              messageCount: c.messageCount + 1,
              tokens: c.tokens + estimateTokens(message.text),
              updated: 'agora',
              preview: message.role === 'user' ? message.text : c.preview,
              title: c.title === 'Nova conversa' && message.role === 'user' ? message.text.slice(0, 48) : c.title,
            }
          : c,
      ),
    )
  }

  function send(text: string) {
    const id = active.id
    append(id, { id: uid(), role: 'user', text })
    setTyping(true)
    // Sem backend: a ANA sempre responde com a confirmação de teste.
    setTimeout(() => {
      setTyping(false)
      setResponding(true)
      setTimeout(() => setResponding(false), 1600)
      append(id, { id: uid(), role: 'assistant', text: 'Teste concluído.', fresh: true })
    }, 1400)
  }

  function newConversation() {
    const conv: Conversation = {
      id: uid(),
      title: 'Nova conversa',
      preview: 'Sem mensagens ainda',
      tags: ['PJe 1º/2º grau', 'Minutadora'],
      messageCount: 0,
      tokens: 0,
      updated: 'agora',
      messages: [],
    }
    setConversations((prev) => [conv, ...prev])
    setActiveId(conv.id)
  }

  const usage = Math.min(100, (active.tokens / TOKEN_LIMIT) * 100)
  const anaState: AnaState = typing ? 'thinking' : responding ? 'responding' : 'idle'
  const isEmpty = active.messages.length === 0

  return (
    <div className="flex min-h-0 flex-1 gap-5 p-5">
      {listOpen && (
        <ConversationList
          conversations={conversations}
          activeId={active.id}
          onSelect={setActiveId}
          onClose={() => setListOpen(false)}
        />
      )}

      <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-card border border-line bg-paper-white">
        {/* Barra superior da conversa */}
        <header className="flex flex-col gap-3 px-6 pt-5 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" active={listOpen} onClick={() => setListOpen((v) => !v)}>
                <History size={15} /> Conversas
              </Button>
              <Button size="sm" onClick={newConversation}>
                <Plus size={15} /> Nova conversa
              </Button>
            </div>
            <a href="#" className="flex items-center gap-1.5 text-sm text-slate-gray hover:text-ink-black">
              <CircleHelp size={15} /> Rever tutorial
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {!isEmpty && <AnaPresence state={anaState} size={52} className="-my-2 -ml-2" />}
            <h1 className="font-serif text-heading-sm truncate">{active.title}</h1>
            <div className="flex flex-wrap gap-1">
              {active.tags.map((t) => (
                <Badge key={t} variant="brand">{t}</Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-1 flex-1 rounded-full bg-mist-gray">
              <div className="h-1 rounded-full bg-brand-500 transition-[width]" style={{ width: `${Math.max(usage, 0.5)}%` }} />
            </div>
            <span className="text-xs text-ash-gray tabular-nums">
              ≈ {formatTokens(active.tokens)} / 200k tokens (estimativa)
            </span>
          </div>
        </header>

        {/* Mensagens */}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto border-t border-line bg-fog-white px-6 py-6">
          <div className="mx-auto flex max-w-[880px] flex-col gap-6">
            {isEmpty && !typing && (
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <AnaPresence state={anaState} size={200} />
                <BlurReveal as="p" className="font-serif text-heading" speedReveal={2}>
                  Como posso ajudar?
                </BlurReveal>
                <p className="max-w-md text-body text-slate-gray">
                  Peça uma minuta, consulte um processo pelo número CNJ ou anexe uma nota do Synapses com @.
                </p>
              </div>
            )}
            {active.messages.map((m) => (
              <MessageView key={m.id} message={m} />
            ))}
            {typing && <TypingIndicator />}
          </div>
        </div>

        <div className={cn('border-t border-line p-4')}>
          <div className="mx-auto max-w-[880px]">
            <ChatComposer onSend={send} disabled={typing} />
          </div>
        </div>
      </section>
    </div>
  )
}
