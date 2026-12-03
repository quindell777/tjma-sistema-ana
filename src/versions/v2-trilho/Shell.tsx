import { Bell, LogOut, Search } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { FallbackAvatar } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { cn } from '@/lib/cn'
import { currentUser, mainNav } from '@/data/navigation'
import { VersionSwitcher } from '../shared/VersionSwitcher'

const BASE = '/v2'

/** Grupos do trilho: uso diário, ferramentas de IA, gestão. */
const GROUPS = [
  ['/inicio', '/assistente', '/meus-prompts', '/prompts-tjma'],
  ['/multi-agent', '/synapses', '/analisador-lotes', '/minutadora', '/anonimizacoes'],
  ['/indicadores', '/alertas', '/credenciais', '/meu-status'],
]

function RailItem({ path }: { path: string }) {
  const item = mainNav.find((n) => n.path === path)!
  return (
    <NavLink
      to={BASE + path}
      aria-label={item.label}
      className={({ isActive }) =>
        cn(
          'group relative grid size-11 place-items-center rounded-full transition-colors',
          isActive ? 'bg-paper-white text-brand-900' : 'text-brand-100/70 hover:bg-paper-white/10 hover:text-paper-white',
        )
      }
    >
      <item.icon size={19} strokeWidth={1.7} />
      {/* Rótulo flutuante no hover/foco */}
      <span className="pointer-events-none absolute left-[calc(100%+14px)] z-50 rounded-full bg-ink-black px-3 py-1.5 text-sm whitespace-nowrap text-paper-white opacity-0 shadow-popover transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.label}
      </span>
    </NavLink>
  )
}

function title(pathname: string) {
  const rest = pathname.slice(BASE.length)
  if (rest === '/inicio') return 'Visão geral'
  return mainNav.find((n) => n.path === rest)?.label ?? 'Sistema ANA'
}

/** Versão B — trilho de ícones escuro + área de trabalho clara. */
export function ShellTrilho() {
  const { pathname } = useLocation()
  return (
    <div className="flex h-dvh overflow-hidden bg-canvas">
      <aside className="flex w-[76px] shrink-0 flex-col items-center gap-2 bg-brand-900 py-5">
        <Link to={`${BASE}/inicio`} aria-label="Sistema ANA — início" className="mb-3">
          <AnaMark size={40} />
        </Link>
        <nav aria-label="Principal" className="flex flex-1 flex-col items-center gap-1 overflow-y-auto">
          {GROUPS.map((g, i) => (
            <div key={i} className={cn('flex flex-col items-center gap-1', i > 0 && 'mt-2 border-t border-paper-white/10 pt-3')}>
              {g.map((p) => <RailItem key={p} path={p} />)}
            </div>
          ))}
        </nav>
        <Link to="/entrar" aria-label="Sair" className="grid size-11 place-items-center rounded-full text-brand-100/70 hover:bg-paper-white/10 hover:text-paper-white">
          <LogOut size={18} />
        </Link>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[72px] shrink-0 items-center gap-5 px-8">
          <div className="min-w-0">
            <p className="text-xs tracking-wide text-ash-gray uppercase">Sistema ANA</p>
            <h1 className="truncate font-serif text-[26px] leading-tight">{title(pathname)}</h1>
          </div>
          <label className="ml-auto flex h-10 w-full max-w-[300px] items-center gap-2 rounded-full bg-paper-white px-4 text-[15px] text-ash-gray shadow-hairline focus-within:ring-4 focus-within:ring-brand-100">
            <Search size={16} />
            <input placeholder="Buscar processo, prompt…" aria-label="Buscar" className="min-w-0 flex-1 bg-transparent text-ink-black outline-none" />
          </label>
          <button aria-label="Notificações" className="relative grid size-10 place-items-center rounded-full bg-paper-white text-slate-gray shadow-hairline hover:text-ink-black">
            <Bell size={17} />
            <span className="absolute top-2 right-2.5 size-2 rounded-full bg-brand-500 ring-2 ring-paper-white" />
          </button>
          <div className="flex items-center gap-3">
            <FallbackAvatar name={currentUser.name} initials={currentUser.initials} size={38} />
            <div className="hidden leading-tight xl:block">
              <p className="text-[15px] font-w450">{currentUser.firstName}</p>
              <p className="flex items-center gap-1.5 text-xs text-success-700"><span className="size-1.5 rounded-full bg-success" /> 2FA PJe · DigiDoc</p>
            </div>
          </div>
        </header>
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <VersionSwitcher className="left-[96px]" />
    </div>
  )
}
