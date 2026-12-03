import { BarChart3, BookOpen, Grid2x2, House, LogOut, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { FallbackAvatar } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { cn } from '@/lib/cn'
import { currentUser, mainNav } from '@/data/navigation'
import { VersionSwitcher } from '../shared/VersionSwitcher'

const BASE = '/v3'

const DOCK = [
  { path: '/inicio', label: 'Início', icon: House },
  { path: '/assistente', label: 'Conversas', icon: MessageCircle },
  { path: '/meus-prompts', label: 'Prompts', icon: BookOpen },
  { path: '/indicadores', label: 'Indicadores', icon: BarChart3 },
]

/** Lançador com todos os módulos — substitui o menu lateral. */
function Launcher({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center bg-brand-900/30 p-4 pb-28 backdrop-blur-sm" onMouseDown={onClose}>
      <div role="dialog" aria-label="Todos os módulos" className="w-full max-w-[720px] rounded-card bg-paper-white p-6 shadow-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-heading-sm">Todos os módulos</h2>
          <button onClick={onClose} aria-label="Fechar" className="grid size-9 place-items-center rounded-full hover:bg-mist-gray"><X size={17} /></button>
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {mainNav.map((n) => (
            <li key={n.path}>
              <Link to={BASE + n.path} onClick={onClose} className="flex flex-col items-center gap-2 rounded-card-sm p-4 text-center hover:bg-fog-white">
                <span className={cn('grid size-12 place-items-center rounded-full', n.ready ? 'bg-brand-50 text-brand-700' : 'bg-mist-gray text-slate-gray')}>
                  <n.icon size={20} strokeWidth={1.7} />
                </span>
                <span className="text-sm leading-tight">{n.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Versão C — sem menu fixo: marca discreta no topo e uma doca flutuante embaixo. */
export function ShellConversa() {
  const [launcher, setLauncher] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setLauncher(false), [pathname])

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-paper-white">
      {/* Halo azul de fundo, em cor relativa à marca */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{ background: 'radial-gradient(60% 100% at 50% 0%, oklch(from var(--color-brand-100) l c h / 0.9), transparent 70%)' }}
      />
      <header className="relative z-20 flex h-16 shrink-0 items-center justify-between px-6">
        <Link to={`${BASE}/inicio`} className="flex items-center gap-2">
          <AnaMark size={28} />
          <span className="font-serif text-[19px]">Sistema <em>ANA</em></span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden h-8 items-center gap-2 rounded-full bg-paper-white/80 px-3 text-sm text-success-700 shadow-hairline sm:flex">
            <span className="size-1.5 rounded-full bg-success" /> PJe · DigiDoc
          </span>
          <FallbackAvatar name={currentUser.name} initials={currentUser.initials} size={34} />
          <Link to="/entrar" aria-label="Sair" className="grid size-9 place-items-center rounded-full text-slate-gray hover:bg-mist-gray hover:text-ink-black"><LogOut size={16} /></Link>
        </div>
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto">
        <Outlet />
      </main>

      <nav aria-label="Principal" className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-paper-white/85 p-1.5 shadow-modal ring-1 ring-line backdrop-blur-md">
        {DOCK.map((d) => (
          <NavLink
            key={d.path}
            to={BASE + d.path}
            className={({ isActive }) =>
              cn(
                'flex h-11 items-center gap-2 rounded-full px-4 text-[15px] transition-colors',
                isActive ? 'bg-brand-600 text-paper-white shadow-brand' : 'text-slate-gray hover:bg-mist-gray hover:text-ink-black',
              )
            }
          >
            <d.icon size={18} strokeWidth={1.8} />
            <span className="hidden md:inline">{d.label}</span>
          </NavLink>
        ))}
        <span className="mx-1 h-6 w-px bg-line" />
        <button onClick={() => setLauncher(true)} aria-label="Todos os módulos" className="grid size-11 place-items-center rounded-full text-slate-gray hover:bg-mist-gray hover:text-ink-black">
          <Grid2x2 size={18} />
        </button>
      </nav>

      <Launcher open={launcher} onClose={() => setLauncher(false)} />
      <VersionSwitcher />
    </div>
  )
}
