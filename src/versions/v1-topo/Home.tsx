import { ArrowRight, ArrowUpRight, ExternalLink, PenLine, Search, SendHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge } from '@/components/spell'
import { cn } from '@/lib/cn'
import { currentUser } from '@/data/navigation'
import { fmt } from '@/data/pje'
import { greeting, todayLabel } from '../shared/greeting'
import { allTasks, graus, shortPerfil, totals } from '../shared/pje'

const BASE = '/v1'

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 px-6 first:pl-0">
      <span className="text-sm text-slate-gray">{label}</span>
      <span className="font-serif text-[40px] leading-none tracking-[-0.6px] tabular-nums">{fmt(value)}</span>
      {hint && <span className="text-xs text-ash-gray">{hint}</span>}
    </div>
  )
}

/** Pergunta rápida: leva o texto para o Assistente já enviado. */
function AskBar() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (text.trim()) navigate(`${BASE}/assistente`, { state: { ask: text.trim() } })
      }}
      className="flex h-14 w-full max-w-[520px] items-center gap-2 rounded-full border border-line bg-paper-white pr-1.5 pl-5 focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-100"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Peça algo à ANA — ex.: triagem dos conclusos para decisão"
        aria-label="Pergunta para a ANA"
        className="min-w-0 flex-1 bg-transparent text-[15px] outline-none"
      />
      <button type="submit" aria-label="Enviar" className="grid size-11 place-items-center rounded-full bg-brand-600 text-paper-white shadow-brand hover:bg-brand-700">
        <SendHorizontal size={17} />
      </button>
    </form>
  )
}

/** Fila única: as tarefas viram um ranking com barra proporcional — o maior volume salta aos olhos. */
function WorkQueue() {
  const [grauId, setGrauId] = useState<'1' | '2'>('1')
  const grau = graus.find((g) => g.id === grauId)!
  const [perfilId, setPerfilId] = useState(grau.perfis[0].id)
  const [query, setQuery] = useState('')
  const perfil = grau.perfis.find((p) => p.id === perfilId) ?? grau.perfis[0]

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...perfil.tarefas].filter((t) => !q || t.label.toLowerCase().includes(q)).sort((a, b) => b.count - a.count)
  }, [perfil, query])
  const max = rows[0]?.count ?? 1
  const total = perfil.tarefas.reduce((a, b) => a + b.count, 0)

  return (
    <section className="rounded-card bg-paper-white p-7 shadow-hairline">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-gray">Painel do PJe</p>
          <h2 className="font-serif text-heading-sm">Fila de trabalho</h2>
        </div>
        <div role="tablist" aria-label="Grau" className="flex rounded-full bg-mist-gray p-1">
          {graus.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === grauId}
              onClick={() => {
                setGrauId(g.id)
                setPerfilId(g.perfis[0].id)
              }}
              className={cn(
                'h-9 rounded-full px-5 text-[15px] transition-colors',
                g.id === grauId ? 'bg-paper-white text-ink-black shadow-hairline' : 'text-slate-gray hover:text-ink-black',
              )}
            >
              {g.title}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {grau.unavailableLabel ? (
          <Badge variant="outline">{grau.unavailableLabel}</Badge>
        ) : (
          grau.perfis.map((p) => (
            <button
              key={p.id}
              onClick={() => setPerfilId(p.id)}
              className={cn(
                'h-8 rounded-full border px-3.5 text-sm transition-colors',
                p.id === perfil.id ? 'border-brand-300 bg-brand-50 text-brand-800' : 'border-line text-slate-gray hover:text-ink-black',
              )}
              title={p.label}
            >
              {shortPerfil(p.label)}
            </button>
          ))
        )}
        <label className="ml-auto flex h-9 items-center gap-2 rounded-full border border-line px-3.5 text-sm text-ash-gray focus-within:border-brand-300">
          <Search size={14} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filtrar tarefas" aria-label="Filtrar tarefas" className="w-36 bg-transparent text-ink-black outline-none" />
        </label>
      </div>

      <div className="mt-6 flex items-baseline justify-between border-b border-line pb-2 text-xs tracking-wide text-ash-gray uppercase">
        <span>Tarefa</span>
        <span>{fmt(total)} no total</span>
      </div>
      <ul>
        {rows.map((t) => (
          <li key={t.label} className="group grid grid-cols-[minmax(0,1fr)_minmax(0,38%)_64px_28px] items-center gap-4 border-b border-line py-3 last:border-0">
            <span className="truncate text-[15px]" title={t.label}>{t.label}</span>
            <span className="h-2 rounded-full bg-mist-gray">
              <span className="block h-2 rounded-full bg-brand-500" style={{ width: `${Math.max(2, (t.count / max) * 100)}%` }} />
            </span>
            <span className="text-right font-w480 tabular-nums">{fmt(t.count)}</span>
            <a href="#" aria-label={`Abrir ${t.label} no PJe`} className="grid size-7 place-items-center rounded-full text-ash-gray opacity-0 transition-opacity group-hover:opacity-100 hover:bg-brand-50 hover:text-brand-700 focus-visible:opacity-100">
              <ExternalLink size={14} />
            </a>
          </li>
        ))}
        {rows.length === 0 && <li className="py-10 text-center text-slate-gray">Nenhuma tarefa com esse nome.</li>}
      </ul>
    </section>
  )
}

function SideList({ title, kind, empty, cta }: { title: string; kind: 'assinar' | 'minha'; empty: string; cta: string }) {
  const items = allTasks.filter((t) => t.kind === kind)
  return (
    <section className="rounded-card bg-paper-white p-6 shadow-hairline">
      <h3 className="flex items-center justify-between text-[17px] font-w480">
        {title}
        <span className="text-sm font-normal text-ash-gray tabular-nums">{fmt(items.reduce((a, b) => a + b.count, 0))}</span>
      </h3>
      {items.length ? (
        <ul className="mt-3 flex flex-col">
          {items.map((t) => (
            <li key={t.label + t.perfil} className="flex items-center justify-between gap-3 border-t border-line py-2.5 text-[15px]">
              <span className="min-w-0">
                <span className="block truncate">{t.label}</span>
                <span className="block truncate text-xs text-ash-gray">{shortPerfil(t.perfil)}</span>
              </span>
              <span className="font-w480 tabular-nums">{t.count}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-gray">{empty}</p>
      )}
      <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline">
        {cta} <ArrowRight size={14} />
      </a>
    </section>
  )
}

export function HomeTopo() {
  return (
    <>
      <section className="border-b border-line bg-paper-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pt-10 pb-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm text-slate-gray">{todayLabel()}</p>
              <h1 className="mt-1 font-serif text-heading tracking-[-0.66px]">
                {greeting()}, <em>{currentUser.firstName}</em>.
              </h1>
            </div>
            <AskBar />
          </div>
          <div className="grid grid-cols-2 gap-y-6 divide-line lg:grid-cols-4 lg:divide-x">
            <Stat label="Tarefas no 1º grau" value={totals.primeiro} hint="12ª Vara da Fazenda Pública" />
            <Stat label="Para assinar" value={totals.assinar} hint="minutas aguardando" />
            <Stat label="Minhas tarefas" value={totals.minhas} hint="atribuídas a você" />
            <Stat label="Acervo no 2º grau" value={totals.segundo} hint="perfis indisponíveis" />
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <WorkQueue />
        <div className="flex flex-col gap-6">
          <SideList title="Assinar agora" kind="assinar" empty="Nada para assinar." cta="Abrir no PJe" />
          <SideList title="Minhas tarefas" kind="minha" empty="Nenhuma tarefa atribuída." cta="Ver todas" />
          <Link to={`${BASE}/minutadora`} className="group flex items-center gap-4 rounded-card bg-brand-50 p-6 text-brand-900 shadow-brand-soft">
            <span className="grid size-11 place-items-center rounded-full bg-paper-white text-brand-700"><PenLine size={19} /></span>
            <span className="flex-1">
              <span className="block font-w480">ANA Minutadora</span>
              <span className="block text-sm text-brand-800/80">Gere minutas a partir da fila</span>
            </span>
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </>
  )
}
