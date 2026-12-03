import { CircleHelp, MessageCircleMore } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { currentUser, mainNav } from '@/data/navigation'
import { Sidebar } from './Sidebar'

function pageTitle(pathname: string) {
  if (pathname === '/inicio') return 'Painel do PJe'
  return mainNav.find((n) => n.path === pathname)?.label ?? 'Sistema ANA'
}

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className="flex h-dvh overflow-hidden bg-canvas">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Cabeçalho: discreto, sem fundo sólido — o azul aparece só nos sinais */}
        <header className="flex h-16 shrink-0 items-center justify-between gap-6 border-b border-line bg-paper-white px-8">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="text-sm text-ash-gray">Sistema ANA /</span>
            <span className="truncate text-[15px] font-w480">{pageTitle(pathname)}</span>
            <span className="hidden text-sm text-slate-gray lg:inline">· Bem-vindo, {currentUser.firstName}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hidden items-center gap-1.5 text-sm text-slate-gray hover:text-ink-black sm:flex">
              <CircleHelp size={15} /> Ajuda
            </a>
            <span className="flex h-8 items-center gap-2 rounded-full bg-success-50 px-3 text-sm text-success-700">
              <span className="size-1.5 rounded-full bg-success" />
              Token ativo
            </span>
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <Outlet />
        </main>
      </div>

      <a
        href="#"
        aria-label="Suporte"
        className="fixed right-6 bottom-6 grid size-12 place-items-center rounded-full bg-brand-500 text-paper-white shadow-brand hover:bg-brand-600"
      >
        <MessageCircleMore size={22} />
      </a>
    </div>
  )
}

/** Rodapé institucional — tipográfico, sem logos raster. */
export function Footer() {
  return (
    <footer className="flex items-center justify-center gap-4 py-6 text-sm text-ash-gray">
      <span className="font-serif text-base text-slate-gray">TJMA</span>
      <span aria-hidden>·</span>
      <span>Sistema ANA</span>
      <span aria-hidden>·</span>
      <span className="font-w480 tracking-wide text-slate-gray">TOADA lab</span>
    </footer>
  )
}
