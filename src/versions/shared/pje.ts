import { graus, sum, type Grau, type TaskRow } from '@/data/pje'

export interface FlatTask extends TaskRow {
  grau: Grau['id']
  grauTitle: string
  perfil: string
  kind: 'tarefa' | 'assinar' | 'minha'
}

/** Todas as tarefas do PJe numa lista só (1º e 2º grau, todos os perfis). */
export const allTasks: FlatTask[] = graus.flatMap((g) =>
  g.perfis.flatMap((p) => [
    ...p.tarefas.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'tarefa' as const })),
    ...p.assinar.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'assinar' as const })),
    ...p.minhas.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'minha' as const })),
  ]),
)

export const totals = {
  primeiro: sum(allTasks.filter((t) => t.grau === '1' && t.kind === 'tarefa')),
  segundo: sum(allTasks.filter((t) => t.grau === '2' && t.kind === 'tarefa')),
  assinar: sum(allTasks.filter((t) => t.kind === 'assinar')),
  minhas: sum(allTasks.filter((t) => t.kind === 'minha')),
}

/** Nome curto do perfil: "12ª Vara da Fazenda Pública de São Luís / Gabinete / Assessor" → "Gabinete · Assessor". */
export function shortPerfil(label: string) {
  const parts = label.split(' / ')
  return parts.length > 1 ? parts.slice(1).join(' · ') : label
}

export { graus, sum }
