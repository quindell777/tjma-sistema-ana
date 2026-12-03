import { myCollections, tjmaCollections } from '@/data/prompts'
import { PromptLibrary } from './PromptLibrary'

export function MeusPrompts() {
  return <PromptLibrary title="Meus" emphasis="prompts" subtitle="Suas coleções pessoais — passe o mouse para abrir o livro." collections={myCollections} />
}

export function PromptsTjma() {
  return <PromptLibrary title="Prompts do" emphasis="TJMA" subtitle="Biblioteca institucional de prompts revisados pelo tribunal." collections={tjmaCollections} />
}
