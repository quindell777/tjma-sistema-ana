import { ChevronLeft, LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { FallbackAvatar } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { cn } from '@/lib/cn'
import { currentUser, mainNav } from '@/data/navigation'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

function StatusDot({ className }: { className?: string }) {
  return <span className={cn('inline-block size-2 rounded-full bg-success', className)} />
}

/** Cartão de status do 2FA automático — barra fina indica validade restante. */
function TwoFactorCard({ label, validity }: { label: string; validity: number }) {
  return (
    <div className="rounded-card-sm bg-mist-gray px-4 py-3">
      <p className="text-xs tracking-wide text-ash-gray uppercase">{label}</p>
      <p className="mt-1 flex items-center gap-2 text-[15px] font-w450">
        <StatusDot /> Ativo
      </p>
      <div className="mt-2 h-1 rounded-full bg-paper-white">
        <div className="h-1 rounded-full bg-brand-500" style={{ width: `${validity}%` }} />
      </div>
    </div>
  )
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        'relative flex h-dvh shrink-0 flex-col border-r border-line bg-paper-white transition-[width] duration-200',
        collapsed ? 'w-[76px]' : 'w-[272px]',
      )}
    >
      <button
        onClick={onToggle}
        aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        className="absolute top-7 -right-3.5 z-10 grid size-7 place-items-center rounded-full border border-line bg-paper-white text-slate-gray shadow-popover hover:text-ink-black"
      >
        <ChevronLeft size={15} className={cn('transition-transform', collapsed && 'rotate-180')} />
      </button>

      {/* Marca */}
      <div className={cn('flex items-center gap-3 px-5 pt-6 pb-5', collapsed && 'justify-center px-0')}>
        <AnaMark size={40} />
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-serif text-[22px] leading-none">
              Sistema <em>ANA</em>
            </p>
            <p className="mt-1 text-xs leading-snug text-ash-gray">Assistente de inteligência artificial do TJMA</p>
          </div>
        )}
      </div>

      {/* Usuário + 2FA */}
      {!collapsed ? (
        <div className="flex flex-col gap-2 px-4">
          <div className="flex items-center gap-3 rounded-card-sm border border-line px-3 py-3">
            <FallbackAvatar name={currentUser.name} size={36} className="shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-w480">{currentUser.name}</p>
              <p className="flex items-center gap-1.5 text-xs text-slate-gray">
                <StatusDot className="size-1.5" /> Usuário autenticado
              </p>
            </div>
          </div>
          <TwoFactorCard label="2FA automático — PJe" validity={82} />
          <TwoFactorCard label="2FA automático — DigiDoc" validity={64} />
        </div>
      ) : (
        <div className="flex justify-center">
          <span className="relative">
            <FallbackAvatar name={currentUser.name} size={36} />
            <StatusDot className="absolute right-0 bottom-0 ring-2 ring-paper-white" />
          </span>
        </div>
      )}

      {/* Navegação */}
      <nav className="mt-6 flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-4">
        {!collapsed && <p className="mb-2 px-3 text-xs tracking-wide text-ash-gray uppercase">Principal</p>}
        <ul className="flex flex-col gap-0.5">
          {mainNav.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/inicio'}
                title={collapsed ? label : undefined}
                className={({ isActive }) =>
                  cn(
                    'flex h-10 items-center gap-3 rounded-full px-3 text-[15px] transition-colors',
                    collapsed && 'justify-center px-0',
                    isActive
                      ? 'bg-brand-50 font-w450 text-brand-700'
                      : 'text-ink-black/80 hover:bg-fog-white hover:text-ink-black',
                  )
                }
              >
                <Icon size={18} strokeWidth={1.75} className="shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-line p-4">
        <NavLink
          to="/entrar"
          title={collapsed ? 'Sair' : undefined}
          className="flex h-10 items-center justify-center gap-2 rounded-full border border-line text-[15px] text-slate-gray hover:text-ink-black"
        >
          <LogOut size={16} /> {!collapsed && 'Sair'}
        </NavLink>
      </div>
    </aside>
  )
}
