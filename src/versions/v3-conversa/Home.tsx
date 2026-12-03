import { ArrowRight, ArrowUpDown, SendHorizontal, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BlurReveal } from '@/components/spell'
import { AnaPresence } from '@/components/three/AnaPresence'
import { cn } from '@/lib/cn'
import { currentUser } from '@/data/navigation'
import { fmt } from '@/data/pje'
import { greeting } from '../shared/greeting'
import { allTasks, shortPerfil, type FlatTask } from '../shared/pje'

const BASE = '/v3'

/** Sugestões montadas a partir dos números do PJe — um clique vira pergunta para a ANA. */
function suggestions() {
  const find = (label: string, grau = '1') => allTasks.filter((t) => t.label === label && t.grau === grau).reduce((a, b) => a + b.count, 0)
  return [
    { n: find('Concluso para decisão'), what: 'conclusos para decisão', ask: 'Faça a triagem dos processos conclusos para decisão, agrupando por assunto.', cta: 'Triar por assunto' },
    { n: allTasks.filter((t) => t.kind === 'assinar').reduce((a, b) => a + b.count, 0), what: 'minutas para assinar', ask: 'Revise as minutas aguardando assinatura e aponte inconsistências.', cta: 'Revisar antes de assinar' },
    { n: find('Documentos não lidos'), what: 'documentos não lidos', ask: 'Resuma as novidades dos documentos não lidos.', cta: 'Resumir novidades' },
    { n: find('Processos suspensos', '2'), what: 'processos suspensos no 2º grau', ask: 'Verifique os prazos dos processos suspensos no 2º grau.', cta: 'Checar prazos' },
  ]
}

type Filter = 'todos' | '1' | '2' | 'assinar'
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: '1', label: '1º grau' },
  { id: '2', label: '2º grau' },
  { id: 'assinar', label: 'Para assinar' },
]

/** Uma tabela só para os dois graus: filtro em chips, ordenação por volume. */
function PjeTable() {
  const [filter, setFilter] = useState<Filter>('todos')
  const [desc, setDesc] = useState(true)
  const rows = useMemo(() => {
    const f = (t: FlatTask) =>
      filter === 'todos' ? t.kind !== 'minha' : filter === 'assinar' ? t.kind === 'assinar' : t.grau === filter && t.kind === 'tarefa'
    return allTasks.filter(f).sort((a, b) => (desc ? b.count - a.count : a.count - b.count))
  }, [filter, desc])
  const max = Math.max(...rows.map((r) => r.count), 1)

  return (
    <section className="mx-auto w-full max-w-[980px] px-6 pb-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-gray">Painel do PJe</p>
          <h2 className="font-serif text-heading-sm">Tudo o que está na sua mesa</h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn('h-9 rounded-full border px-4 text-sm', filter === f.id ? 'border-ink-black bg-ink-black text-paper-white' : 'border-line text-slate-gray hover:text-ink-black')}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <table className="mt-5 w-full border-separate border-spacing-0 text-[15px]">
        <thead>
          <tr className="text-left text-xs tracking-wide text-ash-gray uppercase">
            <th className="border-b border-line py-2 font-normal">Tarefa</th>
            <th className="hidden border-b border-line py-2 font-normal md:table-cell">Origem</th>
            <th className="w-[34%] border-b border-line py-2 text-right font-normal">
              <button onClick={() => setDesc((d) => !d)} className="inline-flex items-center gap-1 uppercase hover:text-ink-black">
                Quantidade <ArrowUpDown size={12} />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={`${t.grau}-${t.perfil}-${t.kind}-${t.label}`} className="hover:bg-fog-white">
              <td className="border-b border-line py-3 pr-4">{t.label}</td>
              <td className="hidden border-b border-line py-3 pr-4 text-sm text-slate-gray md:table-cell">
                {t.grauTitle} · {shortPerfil(t.perfil)}
              </td>
              <td className="border-b border-line py-3">
                <span className="flex items-center justify-end gap-3">
                  <span className="h-1.5 flex-1 rounded-full bg-mist-gray">
                    <span className={cn('block h-1.5 rounded-full', t.grau === '1' ? 'bg-brand-500' : 'bg-indigo-400')} style={{ width: `${Math.max(1.5, (t.count / max) * 100)}%` }} />
                  </span>
                  <span className="w-16 text-right font-w480 tabular-nums">{fmt(t.count)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 flex items-center gap-4 text-xs text-ash-gray">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand-500" /> 1º grau</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-indigo-400" /> 2º grau</span>
      </p>
    </section>
  )
}

export function HomeConversa() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const ask = (q: string) => navigate(`${BASE}/assistente`, { state: { ask: q } })

  return (
    <>
      <section className="mx-auto flex w-full max-w-[860px] flex-col items-center px-6 pt-4 pb-14 text-center">
        <AnaPresence size={170} />
        <BlurReveal as="h1" className="font-serif text-[52px] leading-[1.15] tracking-[-0.8px]" speedReveal={2}>
          {`${greeting()}, ${currentUser.firstName}. Por onde começamos?`}
        </BlurReveal>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) ask(text.trim())
          }}
          className="mt-8 flex w-full items-center gap-2 rounded-full bg-paper-white p-2 pl-6 shadow-modal ring-1 ring-line focus-within:ring-4 focus-within:ring-brand-100"
        >
          <Sparkles size={18} className="shrink-0 text-brand-500" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Peça uma minuta, consulte um processo pelo número CNJ…"
            aria-label="Pergunta para a ANA"
            className="h-12 min-w-0 flex-1 bg-transparent text-body-lg outline-none"
          />
          <button type="submit" aria-label="Enviar" className="grid size-12 place-items-center rounded-full bg-brand-600 text-paper-white shadow-brand hover:bg-brand-700">
            <SendHorizontal size={18} />
          </button>
        </form>
      </section>

      <section className="mx-auto w-full max-w-[1180px] px-6 pb-16">
        <p className="mb-3 text-center text-sm text-slate-gray">Sugestões a partir do seu PJe</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {suggestions().map((s) => (
            <li key={s.what}>
              <button onClick={() => ask(s.ask)} className="group flex h-full w-full flex-col items-start gap-2 rounded-card border border-line bg-paper-white p-5 text-left transition-[border-color,box-shadow] hover:border-brand-300 hover:shadow-brand-soft">
                <span className="font-serif text-[40px] leading-none tabular-nums">{fmt(s.n)}</span>
                <span className="text-[15px] text-slate-gray">{s.what}</span>
                <span className="mt-auto flex items-center gap-1 pt-2 text-sm text-brand-700">
                  {s.cta} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <PjeTable />
    </>
  )
}
