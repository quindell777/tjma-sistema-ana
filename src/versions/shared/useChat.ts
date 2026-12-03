import { useState } from 'react'
import type { AnaState } from '@/components/three/AnaPresence'
import { seedConversations, TOKEN_LIMIT, type Conversation, type Message } from '@/data/conversations'

const uid = () => Math.random().toString(36).slice(2, 10)
const estimateTokens = (text: string) => Math.ceil(text.length / 4)

/** Estado do Assistente compartilhado pelas três versões — só o esqueleto muda entre elas. */
export function useChat(initial: Conversation[] = seedConversations) {
  const [conversations, setConversations] = useState<Conversation[]>(initial)
  const [activeId, setActiveId] = useState(initial[0].id)
  const [typing, setTyping] = useState(false)
  const [responding, setResponding] = useState(false)

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0]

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

  function send(text: string, targetId = active.id) {
    append(targetId, { id: uid(), role: 'user', text })
    setTyping(true)
    // Sem backend: a ANA sempre responde com a confirmação de teste.
    setTimeout(() => {
      setTyping(false)
      setResponding(true)
      setTimeout(() => setResponding(false), 1600)
      append(targetId, { id: uid(), role: 'assistant', text: 'Teste concluído.', fresh: true })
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
    return conv.id
  }

  /** Abre uma conversa nova já com a primeira pergunta (atalhos da Home). */
  function startWith(text: string) {
    const id = newConversation()
    send(text, id)
  }

  const anaState: AnaState = typing ? 'thinking' : responding ? 'responding' : 'idle'
  const usage = Math.min(100, (active.tokens / TOKEN_LIMIT) * 100)

  return { conversations, active, activeId: active.id, setActiveId, typing, anaState, usage, send, newConversation, startWith }
}

export type Chat = ReturnType<typeof useChat>
