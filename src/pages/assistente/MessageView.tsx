import { CopyButton, FallbackAvatar, ShimmerText, WordsStagger } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { currentUser } from '@/data/navigation'
import type { Message, Segment } from '@/data/conversations'

function renderSegment(seg: Segment, i: number) {
  if (typeof seg === 'string') {
    return seg === 'não provido' ? <strong key={i} className="font-w480">{seg}</strong> : <span key={i}>{seg}</span>
  }
  return (
    <span key={i} className="group/ref mx-0.5 inline-flex items-center rounded-md bg-brand-50 py-0.5 pr-0.5 pl-1.5 align-baseline">
      <code className="font-mono text-[13px] text-brand-700">{seg.ref}</code>
      <CopyButton value={seg.ref} size="sm" className="size-5 [&_svg]:size-3" />
    </span>
  )
}

/** Texto plano da mensagem (com a linha do tempo) para o botão copiar. */
function plainText(m: Message) {
  const timeline = (m.timeline ?? [])
    .map((e) => `${e.date}\n${e.items.map((it) => '• ' + it.map((s) => (typeof s === 'string' ? s : s.ref)).join('')).join('\n')}`)
    .join('\n\n')
  return [m.text, timeline].filter(Boolean).join('\n\n')
}

function AnaAvatar({ pulse }: { pulse?: boolean }) {
  return <AnaMark size={36} pulse={pulse} />
}

export function MessageView({ message }: { message: Message }) {
  if (message.role === 'user') {
    return (
      <div className="flex items-start justify-end gap-3">
        <div className="flex max-w-[70%] flex-col items-end gap-1">
          <span className="text-xs tracking-wide text-ash-gray uppercase">Você</span>
          <p className="rounded-[20px] rounded-tr-md bg-brand-600 px-4 py-2.5 text-[15px] whitespace-pre-wrap text-paper-white">
            {message.text}
          </p>
        </div>
        <FallbackAvatar name={currentUser.name} size={36} className="shrink-0" />
      </div>
    )
  }

  return (
    <div className="group flex items-start gap-3">
      <AnaAvatar />
      <div className="flex max-w-[80%] flex-col gap-1">
        <span className="text-xs tracking-wide text-ash-gray uppercase">ANA</span>
        <div className="rounded-[20px] rounded-tl-md border border-line bg-paper-white px-5 py-3.5 text-[15px] leading-relaxed">
          {message.fresh ? (
            <WordsStagger stagger={0.06} speed={0.35}>{message.text}</WordsStagger>
          ) : (
            <p>{message.text}</p>
          )}
          {message.timeline && (
            <ol className="mt-4 flex flex-col gap-4 border-l border-line pl-5">
              {message.timeline.map((entry) => (
                <li key={entry.date} className="relative">
                  <span className="absolute top-1.5 -left-[25px] size-2 rounded-full bg-brand-500 ring-4 ring-paper-white" />
                  <p className="font-w480">{entry.date}</p>
                  {entry.items.map((item, i) => (
                    <p key={i} className="text-ink-black/85">
                      {item.map(renderSegment)}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
          <CopyButton value={plainText(message)} size="sm" />
        </div>
      </div>
    </div>
  )
}

/** "Digitando" — texto com brilho do Spell no lugar dos três pontos. */
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">
      <AnaAvatar pulse />
      <div className="rounded-full border border-line bg-paper-white px-4 py-2.5 text-[15px] text-slate-gray">
        <ShimmerText duration={1.2} delay={0}>ANA está analisando…</ShimmerText>
      </div>
    </div>
  )
}
