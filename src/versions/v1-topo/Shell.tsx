import { ChevronDown, LogOut, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { FallbackAvatar, Kbd } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { cn } from '@/lib/cn'
import { currentUser, mainNav } from '@/data/navigation'
import { VersionSwitcher } from '../shared/VersionSwitcher'
import { CommandPalette } from './CommandPalette'

const BASE = '/v1'

/** Os quatro destinos de uso diário ficam visíveis; o resto vai para "Módulos". */
const PRIMARY = ['/inicio', '/assistente', '/meus-prompts', '/indicadores']

function useClickOutside(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const h = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && close()
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [open, close])
  return ref
}

function ModulesMenu() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(open, () => setOpen(false))
  const { pathname } = useLocation()
  const others = mainNav.filter((n) => !PRIMARY.includes(n.path))
  const activeOther = others.some((n) => pathname === BASE + n.path)

  useEffect(() => setOpen(false), [pathname])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn(
          'flex h-9 items-center gap-1 rounded-full px-4 text-[15px] transition-colors',
          activeOther || open ? 'bg-brand-50 text-brand-700' : 'text-slate-gray hover:text-ink-black',
        )}
      >
        Módulos <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute top-12 left-1/2 z-40 grid w-[560px] -translate-x-1/2 grid-cols-2 gap-1 rounded-card-elevated bg-paper-white p-3 shadow-modal">
          {others.map((n) => (
            <Link
              key={n.path}
              to={BASE + n.path}
              className="flex items-start gap-3 rounded-card-sm p-3 hover:bg-fog-white"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                <n.icon size={17} strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-w450">{n.label}</span>
                <span className="block text-xs text-ash-gray">{n.ready ? 'Disponível' : 'Em desenvolvimento'}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function UserMenu() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(open, () => setOpen(false))
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Conta" className="flex items-center gap-2 rounded-full p-0.5 pr-2 hover:bg-mist-gray">
        <FallbackAvatar name={currentUser.name} initials={currentUser.initials} size={34} />
        <ChevronDown size={14} className="text-slate-gray" />
      </button>
      {open && (
        <div className="absolute top-12 right-0 z-40 w-[300px] rounded-card-elevated bg-paper-white p-4 shadow-modal">
          <p className="font-w480">{currentUser.name}</p>
          <p className="text-sm text-ash-gray">Usuário autenticado</p>
          <div className="mt-4 flex flex-col gap-2">
            {['2FA automático — PJe', '2FA automático — DigiDoc'].map((l) => (
              <div key={l} className="flex items-center justify-between rounded-card-sm bg-fog-white px-3 py-2 text-sm">
                <span className="text-slate-gray">{l}</span>
                <span className="flex items-center gap-1.5 text-success-700"><span className="size-1.5 rounded-full bg-success" />Ativo</span>
              </div>
            ))}
          </div>
          <Link to="/entrar" className="mt-4 flex h-10 items-center justify-center gap-2 rounded-full border border-line text-[15px] hover:border-ink-black/30">
            <LogOut size={15} /> Sair
          </Link>
        </div>
      )}
    </div>
  )
}

/** Versão A — sem barra lateral: tudo no topo, conteúdo em largura total. */
export function ShellTopo() {
  const [palette, setPalette] = useState(false)

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((v) => !v)
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-fog-white">
      <header className="relative z-30 shrink-0 border-b border-line bg-paper-white">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-6 px-6">
          <Link to={`${BASE}/inicio`} className="flex shrink-0 items-center gap-2.5">
            <AnaMark size={32} />
            <span className="font-serif text-[21px] leading-none">Sistema <em>ANA</em></span>
          </Link>

          <nav aria-label="Principal" className="flex items-center gap-1">
            {mainNav
              .filter((n) => PRIMARY.includes(n.path))
              .map((n) => (
                <NavLink
                  key={n.path}
                  to={BASE + n.path}
                  className={({ isActive }) =>
                    cn(
                      'flex h-9 items-center rounded-full px-4 text-[15px] transition-colors',
                      isActive ? 'bg-ink-black text-paper-white' : 'text-slate-gray hover:text-ink-black',
                    )
                  }
                >
                  {n.path === '/inicio' ? 'Início' : n.label.replace('Assistente ANA', 'Assistente').replace('Painel de indicadores', 'Indicadores')}
                </NavLink>
              ))}
            <ModulesMenu />
          </nav>

          <button
            onClick={() => setPalette(true)}
            className="ml-auto flex h-10 w-full max-w-[340px] items-center gap-2.5 rounded-full bg-mist-gray px-4 text-[15px] text-ash-gray hover:bg-[oklch(from_var(--color-mist-gray)_calc(l_-_0.02)_c_h)]"
          >
            <Search size={16} />
            <span className="flex-1 text-left">Buscar ou perguntar à ANA</span>
            <Kbd keys={['Ctrl', 'K']} />
          </button>

          <span className="hidden h-8 shrink-0 items-center gap-2 rounded-full bg-success-50 px-3 text-sm text-success-700 xl:flex">
            <span className="size-1.5 rounded-full bg-success" /> PJe conectado
          </span>
          <UserMenu />
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <Outlet />
      </main>

      <CommandPalette base={BASE} open={palette} onClose={() => setPalette(false)} />
      <VersionSwitcher />
    </div>
  )
}
