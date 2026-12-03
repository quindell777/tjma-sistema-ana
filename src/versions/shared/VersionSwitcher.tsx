import { Layers } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { stripBase, versionBase, VERSIONS } from './paths'

/** Pílula flutuante para comparar as três propostas mantendo a mesma página aberta. */
export function VersionSwitcher({ className }: { className?: string }) {
  const { pathname } = useLocation()
  const base = versionBase(pathname)
  const rest = stripBase(pathname)

  return (
    <nav
      aria-label="Trocar versão da interface"
      className={cn(
        'fixed bottom-5 left-5 z-50 flex items-center gap-1 rounded-full bg-ink-black/90 p-1 pl-3 text-paper-white shadow-modal backdrop-blur',
        className,
      )}
    >
      <Link to="/versoes" className="mr-1 flex items-center gap-1.5 text-xs text-paper-white/70 hover:text-paper-white">
        <Layers size={13} /> Versões
      </Link>
      {VERSIONS.map((v) => (
        <Link
          key={v.id}
          to={`${v.path}${rest}`}
          aria-current={base === v.path ? 'page' : undefined}
          className={cn(
            'grid h-7 min-w-7 place-items-center rounded-full px-2 text-xs font-w480 transition-colors',
            base === v.path ? 'bg-paper-white text-ink-black' : 'text-paper-white/80 hover:bg-paper-white/15',
          )}
          title={`${v.name} — ${v.title}`}
        >
          {v.name.slice(-1)}
        </Link>
      ))}
    </nav>
  )
}
