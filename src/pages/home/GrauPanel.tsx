import { ChevronDown, Inbox } from 'lucide-react'
import { useMemo, useState } from 'react'
import { cn } from '@/lib/cn'
import { fmt, sum, type Grau, type TaskRow } from '@/data/pje'

type TabKey = 'assinar' | 'minhas' | 'tarefas'

const tabs: { key: TabKey; label: string }[] = [
  { key: 'assinar', label: 'Assinar' },
  { key: 'minhas', label: 'Minhas' },
  { key: 'tarefas', label: 'Tarefas' },
]

function TaskList({ rows, loading }: { rows: TaskRow[]; loading: boolean }) {
  const sorted = useMemo(() => [...rows].sort((a, b) => b.count - a.count), [rows])
  const max = sorted[0]?.count ?? 1

  if (loading) {
    return (
      <ul className="flex flex-col gap-1.5 p-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <li key={i} className="h-10 animate-pulse rounded-xl bg-mist-gray" style={{ opacity: 1 - i * 0.1 }} />
        ))}
      </ul>
    )
  }

  if (!sorted.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
        <Inbox size={22} strokeWidth={1.5} className="text-smoke-gray" />
        <p className="text-[15px]">Nada por aqui</p>
        <p className="text-sm text-slate-gray">Nenhum processo nesta fila no momento.</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-1 p-3">
      {sorted.map((row) => (
        <li key={row.label}>
          <button className="group relative flex h-10 w-full items-center justify-between gap-4 overflow-hidden rounded-xl px-3 text-left hover:bg-fog-white">
            {/* Barra proporcional ao volume, atrás do texto */}
            <span
              aria-hidden
              className="absolute inset-y-1 left-0 rounded-r-lg bg-brand-50 transition-colors group-hover:bg-brand-100"
              style={{ width: `${Math.max(2, (row.count / max) * 100)}%` }}
            />
            <span className="relative truncate text-[15px] text-ink-black">{row.label}</span>
            <span className="relative font-w480 text-brand-700 tabular-nums">{fmt(row.count)}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export function GrauPanel({ grau, loading }: { grau: Grau; loading: boolean }) {
  const [perfilId, setPerfilId] = useState(grau.perfis[0].id)
  const [tab, setTab] = useState<TabKey>('tarefas')
  const perfil = grau.perfis.find((p) => p.id === perfilId) ?? grau.perfis[0]
  const disabled = !!grau.unavailableLabel

  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-paper-white">
      <header className="flex flex-col gap-4 px-6 pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-heading-sm">{grau.title}</h2>
          <span className="text-sm text-ash-gray">Tarefas</span>
        </div>
        <label className="relative block">
          <span className="sr-only">Perfil do {grau.title}</span>
          <select
            value={perfilId}
            disabled={disabled}
            onChange={(e) => setPerfilId(e.target.value)}
            className="h-10 w-full appearance-none truncate rounded-full border border-line bg-fog-white pr-10 pl-4 text-sm outline-none focus:border-brand-500 disabled:text-smoke-gray"
          >
            {disabled ? (
              <option>{grau.unavailableLabel}</option>
            ) : (
              grau.perfis.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))
            )}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute top-3 right-4 text-slate-gray" />
        </label>
      </header>

      {/* Contadores em abas */}
      <div role="tablist" className="mx-6 mt-5 grid grid-cols-3 gap-1 rounded-card-sm bg-mist-gray p-1">
        {tabs.map(({ key, label }) => {
          const active = tab === key
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(key)}
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-xl py-3 transition-colors',
                active ? 'bg-paper-white shadow-popover' : 'hover:bg-paper-white/60',
              )}
            >
              <span className={cn('font-serif text-[34px] leading-none tabular-nums', active ? 'text-brand-700' : 'text-ink-black/70')}>
                {loading ? '—' : fmt(sum(perfil[key]))}
              </span>
              <span className="text-xs tracking-wide text-slate-gray uppercase">{label}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-2 max-h-[440px] min-h-[240px] overflow-y-auto">
        <TaskList rows={perfil[tab]} loading={loading} />
      </div>
    </section>
  )
}
