/** Trecho de texto ou referência a um ID de documento do PJe (renderizado como chip). */
export type Segment = string | { ref: string }

export interface TimelineEntry {
  date: string
  items: Segment[][]
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  timeline?: TimelineEntry[]
  /** Resposta recém-chegada: revela palavra a palavra. */
  fresh?: boolean
}

export interface Conversation {
  id: string
  title: string
  preview: string
  tags: string[]
  messageCount: number
  tokens: number
  updated: string
  messages: Message[]
}

const greeting = (id: string): Message[] => [
  { id: `${id}-u`, role: 'user', text: 'Olá' },
  { id: `${id}-a`, role: 'assistant', text: 'Olá! Como posso ajudar hoje — minutas ou consultas?' },
]

export const seedConversations: Conversation[] = [
  {
    id: 'c1',
    title: 'Olá!',
    preview: 'Linha do tempo do processo de apelação',
    tags: ['PJe 1º/2º grau', 'Minutadora'],
    messageCount: 38,
    tokens: 4700,
    updated: 'há 3 semanas',
    messages: [
      { id: 'm1', role: 'user', text: 'Monte a linha do tempo do processo, do mais recente ao mais antigo.' },
      {
        id: 'm2',
        role: 'assistant',
        text: 'Aqui está a linha do tempo das movimentações relevantes:',
        timeline: [
          {
            date: '02/03/2023',
            items: [['Conhecido o recurso e ', 'não provido', ' (Decisão ID ', { ref: '23799037' }, '), publicada no DJe em 02/03/2023.']],
          },
          {
            date: '02/02/2023',
            items: [
              ['Conclusos ao relator ou relator substituto.'],
              ['Juntada de Parecer da Procuradoria-Geral de Justiça — falta de interesse ministerial (IDs ', { ref: '23230582' }, ' / ', { ref: '23230583' }, ').'],
            ],
          },
          { date: '13/01/2023', items: [['Proferido despacho de mero expediente (ID ', { ref: '22686019' }, ').']] },
          { date: '28/09/2022', items: [['Recebidos os autos, conclusos para despacho e distribuídos por sorteio na 2ª Instância (Apelação Cível).']] },
          { date: '23/08/2022', items: [['Juntada de Contrarrazões do Estado do Maranhão (ID ', { ref: '20506126' }, ').']] },
          { date: '14/03/2022', items: [['Sentença proferida na origem — 6ª Vara da Fazenda Pública (ID ', { ref: '20506120' }, ').']] },
        ],
      },
      { id: 'm3', role: 'user', text: 'Olá!' },
      { id: 'm4', role: 'assistant', text: 'Olá! Como posso ajudar hoje — minutas ou consultas?' },
    ],
  },
  {
    id: 'c2', title: 'Olá', preview: 'Olá', tags: ['PJe 1º/2º grau', 'Synapses', 'Minutadora'],
    messageCount: 6, tokens: 240, updated: 'há 1 mês', messages: greeting('c2'),
  },
  {
    id: 'c3', title: 'Olá', preview: 'Olá',
    tags: ['PJe 1º/2º grau', 'JurisConsult', 'Synapses', 'Superiores / BNP / Militar', 'Minutadora', 'Analisar prompt injection', 'Prompts / Agêntico'],
    messageCount: 12, tokens: 2100, updated: 'há 1 mês', messages: greeting('c3'),
  },
  {
    id: 'c4', title: 'ola', preview: 'ola', tags: ['PJe 1º/2º grau', 'Minutadora'],
    messageCount: 70, tokens: 8200, updated: 'há 2 meses', messages: greeting('c4'),
  },
  {
    id: 'c5', title: 'Quais arquivos tem no meu Synapses', preview: 'Quais arquivos tem no meu Synapses',
    tags: ['Synapses', 'Prompts / Agêntico'], messageCount: 2, tokens: 531, updated: 'há 2 meses',
    messages: [
      { id: 'c5-u', role: 'user', text: 'Quais arquivos tem no meu Synapses?' },
      { id: 'c5-a', role: 'assistant', text: 'Teste concluído.' },
    ],
  },
  {
    id: 'c6', title: 'Liste minhas pendências no DigiDoc', preview: 'Liste minhas pendências no DigiDoc',
    tags: ['DigiDoc', 'Minutadora', 'Analisar prompt injection'], messageCount: 22, tokens: 1900, updated: 'há 2 meses',
    messages: [
      { id: 'c6-u', role: 'user', text: 'Liste minhas pendências no DigiDoc' },
      { id: 'c6-a', role: 'assistant', text: 'Teste concluído.' },
    ],
  },
]

export const TOKEN_LIMIT = 200_000

export function formatTokens(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}k` : String(n)
}
