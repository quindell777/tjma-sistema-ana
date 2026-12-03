import { BookOpen } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Footer } from '@/components/layout'
import { Badge, BookDescription, BookHeader, BookTitle, CopyButton, LabelInput, PerspectiveBook } from '@/components/spell'
import { cn } from '@/lib/cn'
import type { Collection, Cover } from '@/data/prompts'

/** Capas em azuis harmônicos; o texto segue a luminância da capa. */
const covers: Record<Cover, string> = {
  navy: 'bg-brand-900 text-paper-white',
  deep: 'bg-[#1d6fb8] text-paper-white',
  brand: 'bg-brand-600 text-paper-white',
  sky: 'bg-sky-400 text-brand-900',
  indigo: 'bg-indigo-400 text-paper-white',
  paper: 'bg-paper-white text-brand-900',
}

interface Props {
  title: string
  emphasis: string
  subtitle: string
  collections: Collection[]
}

/** Estante de coleções de prompts — cada coleção é um livro 3D (Spell PerspectiveBook). */
export function PromptLibrary({ title, emphasis, subtitle, collections }: Props) {
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(collections[0]?.id ?? null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return collections
    return collections.filter((c) =>
      [c.title, c.description, ...c.prompts.flatMap((p) => [p.title, p.text, ...p.tags])].join(' ').toLowerCase().includes(q),
    )
  }, [collections, query])

  const open = collections.find((c) => c.id === openId)

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-page flex-1 px-8 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-heading tracking-[-0.66px]">
              {title} <em>{emphasis}</em>
            </h1>
            <p className="mt-2 text-body text-slate-gray">{subtitle}</p>
          </div>
          <div className="w-80">
            <LabelInput label="Buscar coleção ou prompt" placeholder=" " type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>

        {/* Estante */}
        <section aria-label="Coleções" className="mt-10 rounded-card border border-line bg-paper-white px-8 pt-10 pb-0">
          <ul className="flex flex-wrap items-end gap-x-10 gap-y-12">
            {filtered.map((c) => (
              <li key={c.id} className="flex flex-col items-center gap-3">
                <button
                  onClick={() => setOpenId(c.id)}
                  aria-pressed={openId === c.id}
                  aria-label={`${c.title} — ${c.prompts.length} prompts`}
                  className="rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-500"
                >
                  <PerspectiveBook size="sm" textured className={covers[c.cover]}>
                    <BookHeader>
                      <BookOpen size={16} strokeWidth={1.6} />
                    </BookHeader>
                    <BookTitle className="text-[19px]">{c.title}</BookTitle>
                    <BookDescription>{c.prompts.length} prompts</BookDescription>
                  </PerspectiveBook>
                </button>
                <span className={cn('h-1 w-10 rounded-full transition-colors', openId === c.id ? 'bg-brand-600' : 'bg-transparent')} />
              </li>
            ))}
            {!filtered.length && <li className="py-12 text-slate-gray">Nenhuma coleção encontrada.</li>}
          </ul>
          {/* Prateleira */}
          <div
            aria-hidden
            className="-mx-8 mt-2 h-4 rounded-b-card bg-mist-gray"
            style={{ boxShadow: 'inset 0 6px 8px -6px oklch(from var(--color-brand-900) l c h / 0.25)' }}
          />
        </section>

        {/* Prompts da coleção aberta */}
        {open && (
          <section className="mt-8 mb-4 rounded-card border border-line bg-paper-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-heading-sm">{open.title}</h2>
              <p className="text-sm text-slate-gray">{open.description}</p>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {open.prompts.map((p) => (
                <li key={p.id} className="flex flex-col gap-3 rounded-card-sm bg-fog-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[16px] font-w480">{p.title}</p>
                    <CopyButton value={p.text} size="sm" />
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink-black/80">{p.text}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <Badge key={t} variant="brand" size="sm">{t}</Badge>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Footer />
    </div>
  )
}
