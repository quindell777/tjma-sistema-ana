export interface Prompt {
  id: string
  title: string
  text: string
  tags: string[]
}

export type Cover = 'deep' | 'brand' | 'sky' | 'indigo' | 'paper' | 'navy'

export interface Collection {
  id: string
  title: string
  description: string
  cover: Cover
  prompts: Prompt[]
}

const p = (id: string, title: string, text: string, tags: string[]): Prompt => ({ id, title, text, tags })

export const tjmaCollections: Collection[] = [
  {
    id: 'sentencas-civeis',
    title: 'Sentenças cíveis',
    description: 'Modelos de fundamentação e dispositivo para o 1º grau.',
    cover: 'navy',
    prompts: [
      p('sc1', 'Sentença de procedência', 'Redija uma sentença de procedência com relatório, fundamentação e dispositivo, a partir dos autos anexados. Cite os IDs dos documentos relevantes.', ['Minutadora', '1º grau']),
      p('sc2', 'Improcedência por falta de provas', 'Elabore sentença de improcedência destacando a ausência de prova constitutiva do direito do autor (art. 373, I, CPC).', ['Minutadora']),
      p('sc3', 'Extinção sem resolução de mérito', 'Minute sentença de extinção sem resolução de mérito, indicando a hipótese do art. 485 do CPC aplicável.', ['Minutadora']),
    ],
  },
  {
    id: 'despachos',
    title: 'Despachos de expediente',
    description: 'Impulsos processuais curtos e padronizados.',
    cover: 'brand',
    prompts: [
      p('de1', 'Intimação para manifestação', 'Gere despacho intimando a parte para se manifestar em 15 dias sobre o documento indicado.', ['Despacho']),
      p('de2', 'Remessa ao MP', 'Gere despacho de vista ao Ministério Público para parecer.', ['Despacho']),
    ],
  },
  {
    id: 'decisoes',
    title: 'Decisões interlocutórias',
    description: 'Tutelas, impugnações e levantamento de suspensão.',
    cover: 'deep',
    prompts: [
      p('di1', 'Tutela de urgência', 'Analise o pedido de tutela de urgência (art. 300, CPC) e minute decisão fundamentada.', ['Minutadora', 'Urgente']),
      p('di2', 'Impugnação ao cumprimento', 'Minute decisão sobre impugnação ao cumprimento de sentença, enfrentando cada tese.', ['Minutadora']),
      p('di3', 'Levantamento de sobrestamento', 'Verifique se cessou a causa da suspensão e minute decisão de levantamento do sobrestamento.', ['Minutadora']),
    ],
  },
  {
    id: 'execucao-fiscal',
    title: 'Execução fiscal',
    description: 'Prescrição intercorrente, penhora e extinção.',
    cover: 'indigo',
    prompts: [
      p('ef1', 'Prescrição intercorrente', 'Analise a ocorrência de prescrição intercorrente (art. 40, LEF) e minute a decisão.', ['Fazenda Pública']),
      p('ef2', 'Extinção por pagamento', 'Minute sentença de extinção da execução fiscal pelo pagamento (art. 924, II, CPC).', ['Fazenda Pública']),
    ],
  },
  {
    id: 'juizados',
    title: 'Juizados especiais',
    description: 'Linguagem simples e dispensa de relatório.',
    cover: 'sky',
    prompts: [
      p('je1', 'Sentença sem relatório', 'Redija sentença de juizado dispensando o relatório (art. 38, Lei 9.099/95), em linguagem simples.', ['Juizado']),
    ],
  },
  {
    id: 'administrativo',
    title: 'Direito administrativo',
    description: 'Servidores, concursos e atos administrativos.',
    cover: 'paper',
    prompts: [
      p('da1', 'Controle de legalidade', 'Analise a legalidade do ato administrativo impugnado, sem adentrar o mérito administrativo.', ['Fazenda Pública']),
      p('da2', 'Concurso público', 'Minute decisão sobre eliminação de candidato em concurso, à luz do edital e da jurisprudência do STF.', ['Fazenda Pública']),
    ],
  },
]

export const myCollections: Collection[] = [
  {
    id: 'minhas-minutas',
    title: 'Minhas minutas',
    description: 'Ajustes pessoais de estilo e estrutura.',
    cover: 'brand',
    prompts: [
      p('mm1', 'Minuta no meu estilo', 'Reescreva a minuta abaixo no meu estilo: frases curtas, sem latinismos, com tópicos numerados.', ['Pessoal']),
      p('mm2', 'Ementa padrão', 'Gere ementa no padrão do gabinete: tema em caixa alta, tese em uma frase, resultado.', ['Pessoal']),
    ],
  },
  {
    id: 'resumos',
    title: 'Resumos de processo',
    description: 'Linhas do tempo e pontos controvertidos.',
    cover: 'sky',
    prompts: [
      p('rp1', 'Linha do tempo', 'Monte a linha do tempo do processo, do mais recente ao mais antigo, citando os IDs.', ['PJe']),
      p('rp2', 'Pontos controvertidos', 'Liste os pontos controvertidos e as provas produzidas sobre cada um.', ['PJe']),
    ],
  },
  {
    id: 'revisao',
    title: 'Revisão de texto',
    description: 'Clareza, coesão e linguagem simples.',
    cover: 'indigo',
    prompts: [p('rt1', 'Linguagem simples', 'Revise o texto para linguagem simples, mantendo o rigor técnico.', ['Revisão'])],
  },
]
