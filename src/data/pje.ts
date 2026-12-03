export interface TaskRow {
  label: string
  count: number
}

export interface Perfil {
  id: string
  label: string
  assinar: TaskRow[]
  minhas: TaskRow[]
  tarefas: TaskRow[]
}

export interface Grau {
  id: '1' | '2'
  title: string
  perfis: Perfil[]
  /** Quando o PJe não devolve perfis, o seletor fica desabilitado com este texto. */
  unavailableLabel?: string
}

export const graus: Grau[] = [
  {
    id: '1',
    title: '1º grau',
    perfis: [
      {
        id: 'vfp12',
        label: '12ª Vara da Fazenda Pública de São Luís / Assessoria / Assessor',
        assinar: [],
        minhas: [],
        tarefas: [
          { label: 'Concluso para decisão', count: 215 },
          { label: 'Documentos não lidos', count: 66 },
          { label: 'Concluso para decisão de impugnação', count: 62 },
          { label: 'Concluso para despacho', count: 62 },
          { label: 'Concluso para decisão de levantamento da suspensão ou sobrestamento', count: 48 },
          { label: 'Assinar decisão', count: 30 },
          { label: 'Concluso para despacho inicial', count: 20 },
          { label: 'Concluso para despacho de cumprimento de sentença', count: 19 },
          { label: 'Documentos não lidos — Advogado', count: 17 },
          { label: 'Concluso para despacho de desarquivamento', count: 13 },
          { label: 'Concluso para sentença', count: 11 },
          { label: 'Aguardando decurso de prazo', count: 9 },
          { label: 'Petições intercorrentes', count: 46 },
        ],
      },
      {
        id: 'vfp12-gab',
        label: '12ª Vara da Fazenda Pública de São Luís / Gabinete / Assessor',
        assinar: [
          { label: 'Minutas de decisão', count: 4 },
          { label: 'Minutas de despacho', count: 2 },
        ],
        minhas: [{ label: 'Concluso para sentença', count: 7 }],
        tarefas: [
          { label: 'Concluso para sentença', count: 38 },
          { label: 'Concluso para decisão', count: 27 },
          { label: 'Documentos não lidos', count: 12 },
          { label: 'Assinar decisão', count: 6 },
        ],
      },
    ],
  },
  {
    id: '2',
    title: '2º grau',
    unavailableLabel: 'Perfis indisponíveis',
    perfis: [
      {
        id: 'segundo',
        label: 'Perfis indisponíveis',
        assinar: [],
        minhas: [],
        tarefas: [
          { label: '(CIV) Devolvidos para instância de origem', count: 20284 },
          { label: '(TR) Arquivo definitivo', count: 9659 },
          { label: '(CIV) Autos migrados remetidos para a instância de origem', count: 1658 },
          { label: 'Processos suspensos', count: 98 },
          { label: '(TR) Processos suspensos', count: 68 },
          { label: 'Documentos não lidos — Advogado — Petição', count: 21 },
          { label: '(CCR) Devolvidos para instância de origem', count: 11 },
          { label: '(TR) Devolvidos para instância de origem', count: 10 },
          { label: 'Aguardando decurso de prazo', count: 10 },
          { label: '(CIV) Despachados', count: 1 },
          { label: '(CIV) Aguardando pauta', count: 3 },
        ],
      },
    ],
  },
]

export const sum = (rows: TaskRow[]) => rows.reduce((acc, r) => acc + r.count, 0)
export const fmt = (n: number) => n.toLocaleString('pt-BR')
