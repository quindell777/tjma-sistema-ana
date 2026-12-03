import { Hammer } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout'
import { BlurReveal } from '@/components/spell'
import { mainNav } from '@/data/navigation'
import { versionBase } from '@/versions/shared/paths'

export function EmDesenvolvimento() {
  const { pathname } = useLocation()
  const base = versionBase(pathname)
  const item = mainNav.find((n) => base + n.path === pathname)
  const title = pathname === '/sair' ? 'Sair' : (item?.label ?? 'Página')

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 items-center justify-center px-8 py-16">
        <div className="flex max-w-lg flex-col items-center gap-5 rounded-card bg-paper-white px-10 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-brand-100 text-brand-800">
            <Hammer size={22} strokeWidth={1.6} />
          </span>
          <p className="text-sm text-ash-gray">{title}</p>
          <BlurReveal key={pathname} as="h1" className="font-serif text-heading tracking-[-0.66px]" speedReveal={2}>
            Em desenvolvimento
          </BlurReveal>
          <p className="text-body text-slate-gray">
            Esta área ainda está sendo construída. Enquanto isso, o Painel do PJe, o Assistente ANA, os prompts e o Painel de indicadores já estão disponíveis.
          </p>
          <div className="mt-2 flex gap-3">
            <Link to={`${base}/inicio`} className="inline-flex h-11 items-center rounded-full bg-brand-600 px-5 text-paper-white hover:bg-brand-700">
              Ir para o painel
            </Link>
            <Link to={`${base}/assistente`} className="inline-flex h-11 items-center rounded-full border border-line bg-paper-white px-5 hover:border-ink-black/30">
              Abrir Assistente
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
