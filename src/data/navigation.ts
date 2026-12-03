import {
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  EyeOff,
  FileStack,
  Home,
  KeyRound,
  MessageCircle,
  Network,
  PenLine,
  Share2,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  /** Páginas ainda não implementadas caem na tela "em desenvolvimento". */
  ready?: boolean
}

export const mainNav: NavItem[] = [
  { path: '/inicio', label: 'Home', icon: Home, ready: true },
  { path: '/credenciais', label: 'Credenciais', icon: KeyRound },
  { path: '/meu-status', label: 'Meu status', icon: Wallet },
  { path: '/assistente', label: 'Assistente ANA', icon: MessageCircle, ready: true },
  { path: '/multi-agent', label: 'Multi-Agent', icon: Share2 },
  { path: '/meus-prompts', label: 'Meus prompts', icon: BookOpen, ready: true },
  { path: '/synapses', label: 'ANA Synapses', icon: Network },
  { path: '/analisador-lotes', label: 'Analisador em Lotes', icon: FileStack },
  { path: '/prompts-tjma', label: 'Prompts do TJMA', icon: BookMarked, ready: true },
  { path: '/minutadora', label: 'ANA Minutadora', icon: PenLine },
  { path: '/anonimizacoes', label: 'Anonimizações', icon: EyeOff },
  { path: '/alertas', label: 'Alertas agendados', icon: Bell },
  { path: '/indicadores', label: 'Painel de indicadores', icon: BarChart3, ready: true },
]

export const currentUser = {
  name: 'Giuliano Vinhais Andrade',
  firstName: 'Giuliano',
  initials: 'G',
}
