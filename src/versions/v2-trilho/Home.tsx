import { ArrowUpRight, PenLine, SendHorizontal, ShieldCheck } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { inkOn, Sparkline, sequential } from '@/components/charts'
import { AnaMark } from '@/components/three/AnaMark'
import { cn } from '@/lib/cn'
import { currentUser } from '@/data/navigation'
import { fmt } from '@/data/pje'
import { greeting } from '../shared/greeting'
import { allTasks, graus, shortPerfil, totals } from '../shared/pje'

const BASE = '/v2'

function Tile({ className, dark, children }: { className?: string; dark?: boolean; children: ReactNode }) {
  return <section className={cn('rounded-card p-6', dark ? 'bg-brand-900 text-paper-white' : 'bg-paper-white shadow-hairline', className)}>{children}</section>
}

/**
 * Mosaico do acervo: cada tarefa é um ladrilho, a intensidade do azul cresce com o volume
 * (escala logarítmica — no 2º grau vai de 1 a 20 mil).
 */
function AcervoMosaic() {
  const [grauId, setGrauId] = useState<'1' | '2'>('1')
  const grau = graus.find((g) => g.id === grauId)!
  const [perfilIdx, setPerfilIdx] = useState(0)
  const perfil = grau.perfis[Math.min(perfilIdx, grau.perfis.length - 1)]
  const rows = useMemo(() => [...perfil.tarefas].sort((a, b) => b.count - a.count), [perfil])
  // Normaliza em log entre o menor e o maior volume: o menor fica claro, o maior bem escuro.
  const hi = Math.log10(rows[0]?.count ?? 1)
  const lo = Math.log10(rows[rows.length - 1]?.count || 1)
  const level = (n: number) => (hi === lo ? 1 : (Math.log10(n || 1) - lo) / (hi - lo))

  return (
    <Tile className="flex flex-col gap-5 lg:col-span-8 lg:row-span-2">
      <header className="flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h2 className="font-serif text-heading-sm">Acervo por tarefa</h2>
          <p className="text-sm text-slate-gray">Quanto mais escuro, maior o volume.</p>
        </div>
        {!grau.unavailableLabel && grau.perfis.length > 1 && (
          <select
            value={perfilIdx}
            onChange={(e) => setPerfilIdx(Number(e.target.value))}
            aria-label="Perfil"
            className="h-9 max-w-[220px] rounded-full border border-line bg-paper-white px-3 text-sm"
          >
            {grau.perfis.map((p, i) => <option key={p.id} value={i}>{shortPerfil(p.label)}</option>)}
          </select>
        )}
        <div className="flex rounded-full bg-mist-gray p-1" role="tablist" aria-label="Grau">
          {graus.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === grauId}
              onClick={() => {
                setGrauId(g.id)
                setPerfilIdx(0)
              }}
              className={cn('h-8 rounded-full px-4 text-sm', g.id === grauId ? 'bg-paper-white shadow-hairline' : 'text-slate-gray')}
            >
              {g.title}
            </button>
          ))}
        </div>
      </header>

      <ul className="grid flex-1 auto-rows-[112px] grid-cols-[repeat(auto-fill,minmax(168px,1fr))] gap-2">
        {rows.map((t, i) => {
          const bg = sequential(0.15 + 0.85 * level(t.count), 1)
          const fg = inkOn(bg)
          return (
            <li key={t.label} className={cn(i === 0 && 'sm:col-span-2 sm:row-span-2')}>
              <a
                href="#"
                title={`${t.label}: ${fmt(t.count)}`}
                className="flex size-full flex-col justify-between rounded-card-sm p-4 transition-transform hover:-translate-y-0.5"
                style={{ background: bg, color: fg }}
              >
                <span className={cn('font-serif leading-none tabular-nums', i === 0 ? 'text-[64px]' : 'text-[30px]')}>{fmt(t.count)}</span>
                <span className={cn('line-clamp-2 leading-snug', i === 0 ? 'text-[17px]' : 'text-[13px]')} style={{ opacity: 0.9 }}>{t.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}

function AskTile() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  return (
    <Tile dark className="flex flex-col gap-4 lg:col-span-4">
      <div className="flex items-center gap-3">
        <AnaMark size={44} pulse />
        <div>
          <p className="font-serif text-[22px] leading-tight">{greeting()}, {currentUser.firstName}.</p>
          <p className="text-sm text-brand-100/80">O que a ANA faz por você agora?</p>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (text.trim()) navigate(`${BASE}/assistente`, { state: { ask: text.trim() } })
        }}
        className="mt-auto flex h-12 items-center gap-2 rounded-full bg-paper-white/10 pr-1 pl-4 ring-1 ring-paper-white/15 focus-within:ring-paper-white/40"
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Pergunte ou peça uma minuta" aria-label="Pergunta para a ANA" className="min-w-0 flex-1 bg-transparent text-[15px] text-paper-white outline-none placeholder:text-brand-100/60" />
        <button type="submit" aria-label="Enviar" className="grid size-10 place-items-center rounded-full bg-paper-white text-brand-900 hover:bg-brand-50">
          <SendHorizontal size={16} />
        </button>
      </form>
    </Tile>
  )
}

function CountTile({ title, kind, className }: { title: string; kind: 'assinar' | 'minha'; className?: string }) {
  const items = allTasks.filter((t) => t.kind === kind)
  const total = items.reduce((a, b) => a + b.count, 0)
  return (
    <Tile className={cn('flex flex-col', className)}>
      <div className="flex items-start justify-between">
        <h3 className="text-[15px] text-slate-gray">{title}</h3>
        <span className="font-serif text-[44px] leading-none tabular-nums">{total}</span>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((t) => (
          <li key={t.label + t.perfil} className="flex items-center justify-between gap-3 rounded-full bg-fog-white px-4 py-2 text-sm">
            <span className="truncate">{t.label}</span>
            <span className="font-w480 tabular-nums">{t.count}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="mt-auto inline-flex items-center gap-1 pt-4 text-sm text-brand-700 hover:underline">Abrir no PJe <ArrowUpRight size={14} /></a>
    </Tile>
  )
}

export function HomeTrilho() {
  const semana = [42, 51, 38, 64, 58, 71, 66]
  return (
    <div className="grid gap-4 px-8 pt-2 pb-24 lg:grid-cols-12">
      <AcervoMosaic />
      <AskTile />
      <CountTile title="Para assinar" kind="assinar" className="lg:col-span-4" />

      <Tile className="flex flex-col gap-3 lg:col-span-4">
        <h3 className="text-[15px] text-slate-gray">Acervo total</h3>
        <div className="flex items-end gap-6">
          <div>
            <p className="font-serif text-[36px] leading-none tabular-nums">{fmt(totals.primeiro)}</p>
            <p className="mt-1 text-xs text-ash-gray">1º grau</p>
          </div>
          <div>
            <p className="font-serif text-[36px] leading-none tabular-nums">{fmt(totals.segundo)}</p>
            <p className="mt-1 text-xs text-ash-gray">2º grau</p>
          </div>
        </div>
        <p className="mt-auto text-sm text-slate-gray">O 2º grau está sem perfis no PJe — números do acervo geral.</p>
      </Tile>
      <CountTile title="Minhas tarefas" kind="minha" className="lg:col-span-4" />
      <Tile className="flex flex-col gap-3 lg:col-span-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] text-slate-gray">Minutas geradas na semana</h3>
          <Link to={`${BASE}/indicadores`} aria-label="Ver indicadores" className="grid size-8 place-items-center rounded-full hover:bg-mist-gray"><ArrowUpRight size={15} /></Link>
        </div>
        <p className="font-serif text-[36px] leading-none tabular-nums">{semana.reduce((a, b) => a + b, 0)}</p>
        <Sparkline values={semana} width={260} height={48} />
      </Tile>

      <Tile className="flex items-center gap-4 lg:col-span-6">
        <span className="grid size-11 place-items-center rounded-full bg-success-50 text-success-700"><ShieldCheck size={20} /></span>
        <div className="flex-1">
          <p className="font-w480">Conexões seguras</p>
          <p className="text-sm text-slate-gray">2FA automático ativo no PJe e no DigiDoc.</p>
        </div>
        <Link to={`${BASE}/credenciais`} className="h-9 rounded-full border border-line px-4 text-sm leading-9 hover:border-ink-black/30">Credenciais</Link>
      </Tile>
      <Link to={`${BASE}/minutadora`} className="group flex items-center gap-4 rounded-card bg-brand-50 p-6 text-brand-900 shadow-brand-soft lg:col-span-6">
        <span className="grid size-11 place-items-center rounded-full bg-paper-white text-brand-700"><PenLine size={19} /></span>
        <span className="flex-1">
          <span className="block font-w480">ANA Minutadora</span>
          <span className="block text-sm text-brand-800/80">Transforme a fila em minutas revisáveis</span>
        </span>
        <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  )
}
