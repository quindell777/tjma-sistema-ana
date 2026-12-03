import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnaMark } from '@/components/three/AnaMark'
import { VERSIONS } from './shared/paths'

/** Miniaturas esquemáticas do esqueleto de cada versão. */
function Wire({ id }: { id: string }) {
  const b = 'bg-brand-200'
  const m = 'bg-mist-gray'
  if (id === 'v1')
    return (
      <div className="flex size-full flex-col gap-1.5 p-3">
        <div className="flex h-4 items-center gap-1 rounded bg-paper-white px-1.5 shadow-hairline">
          <span className="size-2 rounded-full bg-brand-500" />{[1, 2, 3, 4].map((i) => <span key={i} className={`h-1.5 w-5 rounded-full ${m}`} />)}<span className={`ml-auto h-2 w-12 rounded-full ${m}`} />
        </div>
        <div className="h-7 rounded bg-paper-white shadow-hairline" />
        <div className="flex flex-1 gap-1.5">
          <div className="flex flex-[2] flex-col gap-1 rounded bg-paper-white p-1.5 shadow-hairline">{[90, 70, 52, 40, 28].map((w) => <span key={w} className={`h-1.5 rounded-full ${b}`} style={{ width: `${w}%` }} />)}</div>
          <div className="flex flex-1 flex-col gap-1.5">{[1, 2].map((i) => <div key={i} className="flex-1 rounded bg-paper-white shadow-hairline" />)}</div>
        </div>
      </div>
    )
  if (id === 'v2')
    return (
      <div className="flex size-full">
        <div className="flex w-5 flex-col items-center gap-1.5 bg-brand-900 py-2">{[1, 2, 3, 4, 5].map((i) => <span key={i} className="size-1.5 rounded-full bg-brand-200/70" />)}</div>
        <div className="grid flex-1 grid-cols-3 grid-rows-3 gap-1.5 p-3">
          <div className="col-span-2 row-span-2 grid grid-cols-3 gap-1 rounded bg-paper-white p-1.5 shadow-hairline">
            {['bg-brand-700', 'bg-brand-500', 'bg-brand-300', 'bg-brand-400', 'bg-brand-200', 'bg-brand-100'].map((c, i) => <span key={i} className={`rounded-sm ${c}`} />)}
          </div>
          <div className="rounded bg-brand-900" />
          <div className="rounded bg-paper-white shadow-hairline" />
          {[1, 2, 3].map((i) => <div key={i} className="rounded bg-paper-white shadow-hairline" />)}
        </div>
      </div>
    )
  return (
    <div className="relative flex size-full flex-col items-center gap-1.5 p-3" style={{ background: 'radial-gradient(70% 60% at 50% 0%, var(--color-brand-100), transparent)' }}>
      <span className="mt-1 size-6 rounded-full bg-gradient-to-br from-sky-400 to-brand-700" />
      <span className="h-1.5 w-2/3 rounded-full bg-ink-black/20" />
      <span className="h-4 w-3/4 rounded-full bg-paper-white shadow-hairline" />
      <div className="mt-1 grid w-full grid-cols-4 gap-1">{[1, 2, 3, 4].map((i) => <span key={i} className="h-6 rounded bg-paper-white shadow-hairline" />)}</div>
      <span className="absolute bottom-2 h-3 w-1/2 rounded-full bg-paper-white shadow-popover" />
    </div>
  )
}

export function Versoes() {
  return (
    <div className="min-h-dvh bg-fog-white px-6 py-14">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-center gap-3">
          <AnaMark size={36} />
          <span className="font-serif text-[22px]">Sistema <em>ANA</em></span>
        </div>
        <h1 className="mt-8 font-serif text-heading-lg tracking-[-0.96px]">Três esqueletos, uma <em>ANA</em>.</h1>
        <p className="mt-2 max-w-[640px] text-body-lg text-slate-gray">
          Mesma identidade visual, organização diferente: onde fica o menu, como a Home expõe o PJe e como o Assistente se distribui na tela.
          Em qualquer página, a pílula no canto inferior esquerdo troca de versão mantendo a mesma tela.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {VERSIONS.map((v) => (
            <li key={v.id}>
              <Link to={`${v.path}/inicio`} className="group flex h-full flex-col overflow-hidden rounded-card bg-paper-white shadow-hairline transition-shadow hover:shadow-artifact">
                <div className="aspect-[16/10] bg-canvas">
                  <Wire id={v.id} />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <p className="text-sm text-brand-700">{v.name}</p>
                  <h2 className="font-serif text-heading-sm">{v.title}</h2>
                  <p className="text-[15px] text-slate-gray">{v.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[15px] font-w450 text-ink-black">
                    Abrir {v.name} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ash-gray">
          A interface anterior continua em <Link to="/inicio" className="underline hover:text-ink-black">/inicio</Link> para comparação.
        </p>
      </div>
    </div>
  )
}
