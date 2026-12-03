import { RefreshCw } from 'lucide-react'
import { BarsSpinner } from '@/components/spell'
import { useState } from 'react'
import { Footer } from '@/components/layout'
import { Button } from '@/components/ui'
import { fmt, graus, sum } from '@/data/pje'
import { GrauPanel } from './GrauPanel'

const now = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

export function PainelPje() {
  const [loading, setLoading] = useState(false)
  const [updatedAt, setUpdatedAt] = useState(now)

  const aguardando = graus.reduce((acc, g) => acc + sum(g.perfis[0].tarefas), 0)
  const assinar = graus.reduce((acc, g) => acc + sum(g.perfis[0].assinar), 0)

  function refresh() {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setUpdatedAt(now())
    }, 900)
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-page flex-1 px-8 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-heading tracking-[-0.66px]">
              Painel do <em>PJe</em>
            </h1>
            <p className="mt-2 text-body text-slate-gray">
              <span className="font-w480 text-ink-black">{fmt(aguardando)}</span> processos aguardando ·{' '}
              <span className="font-w480 text-ink-black">{fmt(assinar)}</span> documentos para assinar · 1º e 2º grau
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-ash-gray">Atualizado às {updatedAt}</span>
            <Button variant="ghost" size="sm" onClick={refresh} disabled={loading}>
              {loading ? <BarsSpinner size={15} label="Atualizando" /> : <RefreshCw size={15} />}
              {loading ? 'Atualizando' : 'Atualizar'}
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          {graus.map((g) => (
            <GrauPanel key={g.id} grau={g} loading={loading} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}
