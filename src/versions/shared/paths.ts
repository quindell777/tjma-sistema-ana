import { useLocation } from 'react-router-dom'

export const VERSIONS = [
  { id: 'v1', path: '/v1', name: 'Versão A', title: 'Navegação no topo', blurb: 'Menu horizontal, busca de comando (Ctrl K) e uma fila de trabalho única com 1º e 2º grau em abas.' },
  { id: 'v2', path: '/v2', name: 'Versão B', title: 'Trilho e mosaico', blurb: 'Trilho de ícones escuro, painel em mosaico (bento) e assistente em três colunas com o contexto do processo.' },
  { id: 'v3', path: '/v3', name: 'Versão C', title: 'Conversa primeiro', blurb: 'A ANA é a página inicial, o menu vira uma doca flutuante e o PJe aparece como sugestões e uma tabela única.' },
] as const

export type VersionId = (typeof VERSIONS)[number]['id']

/** Prefixo da versão atual (/v1, /v2, /v3) ou '' para a interface original. */
export function versionBase(pathname: string) {
  const m = pathname.match(/^\/(v[123])(?=\/|$)/)
  return m ? `/${m[1]}` : ''
}

export function useVersionBase() {
  return versionBase(useLocation().pathname)
}

/** Caminho sem o prefixo da versão — usado para trocar de versão mantendo a página. */
export function stripBase(pathname: string) {
  return pathname.slice(versionBase(pathname).length) || '/inicio'
}
