import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarsSpinner, LabelInput } from '@/components/spell'
import { AnaMark } from '@/components/three/AnaMark'
import { JusticeScale } from '@/components/three/JusticeScale'
import { Button } from '@/components/ui'

/** Tela de entrada — sem autenticação real: qualquer envio leva ao painel. */
export function Entrar() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/versoes'), 900)
  }

  return (
    <div className="grid min-h-dvh bg-paper-white lg:grid-cols-[1.1fr_1fr]">
      {/* Cena */}
      <section
        className="relative hidden overflow-hidden lg:block"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 35%, oklch(from var(--color-brand-600) calc(l + 0.06) c h) 0%, var(--color-brand-800) 45%, oklch(from var(--color-brand-900) calc(l - 0.08) c h) 100%)',
        }}
      >
        <JusticeScale className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-12 text-paper-white">
          <p className="font-serif text-heading leading-tight tracking-[-0.66px]">
            Justiça com <em>inteligência</em>.
          </p>
          <p className="mt-3 max-w-md text-body text-sky-100/85">
            A assistente de IA do Tribunal de Justiça do Maranhão para minutas, consultas e gestão do acervo.
          </p>
        </div>
      </section>

      {/* Formulário */}
      <section className="flex flex-col justify-between px-8 py-10 sm:px-16">
        <div className="flex items-center gap-3">
          <AnaMark size={40} />
          <p className="font-serif text-[24px] leading-none">
            Sistema <em>ANA</em>
          </p>
        </div>

        <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-5">
          <div>
            <h1 className="font-serif text-heading tracking-[-0.66px]">Entrar</h1>
            <p className="mt-2 text-body text-slate-gray">Use as mesmas credenciais do PJe.</p>
          </div>
          <LabelInput label="CPF ou usuário" placeholder=" " name="usuario" autoComplete="username" required />
          <LabelInput label="Senha" type="password" placeholder=" " name="senha" autoComplete="current-password" required />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-gray">
              <input type="checkbox" className="size-4 accent-brand-600" /> Manter conectado
            </label>
            <a href="#" className="text-brand-700 hover:underline">Esqueci a senha</a>
          </div>
          <Button type="submit" disabled={loading} className="mt-2 w-full">
            {loading ? <BarsSpinner size={16} label="Entrando" /> : null}
            {loading ? 'Entrando…' : 'Entrar'}
            {!loading && <ArrowRight size={16} />}
          </Button>
          <p className="flex items-center justify-center gap-2 text-xs text-ash-gray">
            <ShieldCheck size={14} /> Acesso com 2FA automático do PJe e DigiDoc
          </p>
        </form>

        <p className="text-center text-sm text-ash-gray">
          <span className="font-serif text-slate-gray">TJMA</span> · Sistema ANA · <span className="font-w480 text-slate-gray">TOADA lab</span>
        </p>
      </section>
    </div>
  )
}
