import { FileText, PenSquare, SendHorizontal, SlidersHorizontal } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { Kbd } from '@/components/spell'
import { Button } from '@/components/ui'
import { DEFAULT_STYLE, StylePopover, styleLabel, type ResponseStyle } from './StylePopover'

interface Props {
  disabled?: boolean
  onSend: (text: string) => void
}

export function ChatComposer({ disabled, onSend }: Props) {
  const [text, setText] = useState('')
  const [style, setStyle] = useState<ResponseStyle>(DEFAULT_STYLE)
  const [styleOpen, setStyleOpen] = useState(false)
  const [editor, setEditor] = useState(false)
  const [note, setNote] = useState(false)

  function send() {
    const value = text.trim()
    if (!value || disabled) return
    onSend(value)
    setText('')
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="relative rounded-card-elevated border border-line bg-paper-white p-3 focus-within:border-brand-300">
      {styleOpen && <StylePopover value={style} onChange={setStyle} onClose={() => setStyleOpen(false)} />}

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        rows={2}
        placeholder="Digite sua mensagem…"
        className="w-full resize-none bg-transparent px-2 py-1 text-[15px] outline-none"
      />

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2 pb-1 text-xs text-slate-gray">
        <span className="flex items-center gap-1"><Kbd keys={[{ display: '↵', key: 'enter' }]} /> envia</span>
        <span className="flex items-center gap-1"><Kbd keys={[{ display: '⇧', key: 'shift' }, { display: '↵', key: 'enter' }]} /> quebra linha</span>
        <span className="flex items-center gap-1"><Kbd keys={['/']} /> abre o Agente</span>
        <span className="flex items-center gap-1"><Kbd keys={['@']} /> anexa uma Nota do Synapses</span>
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="xs" active={editor} onClick={() => setEditor((v) => !v)}>
            <PenSquare size={14} /> Editor de minuta
          </Button>
          <Button variant="ghost" size="xs" active={styleOpen} onClick={() => setStyleOpen((v) => !v)}>
            <SlidersHorizontal size={14} /> Estilo
            <span className="text-slate-gray">· {styleLabel(style)}</span>
          </Button>
          <Button variant="ghost" size="xs" active={note} onClick={() => setNote((v) => !v)}>
            <FileText size={14} /> Nota
          </Button>
        </div>
        <Button size="sm" onClick={send} disabled={disabled || !text.trim()}>
          <SendHorizontal size={15} /> Enviar
        </Button>
      </div>
    </div>
  )
}
