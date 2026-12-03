import { Navigate, Route } from 'react-router-dom'
import { EmDesenvolvimento } from '@/pages/EmDesenvolvimento'
import { PainelIndicadores } from '@/pages/indicadores/PainelIndicadores'
import { MeusPrompts, PromptsTjma } from '@/pages/prompts'
import { AssistenteTrilho } from './Assistente'
import { HomeTrilho } from './Home'
import { ShellTrilho } from './Shell'

/** Versão B — trilho de ícones e mosaico. */
export const routesV2 = (
  <Route path="v2" element={<ShellTrilho />}>
    <Route index element={<Navigate to="inicio" replace />} />
    <Route path="inicio" element={<HomeTrilho />} />
    <Route path="assistente" element={<AssistenteTrilho />} />
    <Route path="indicadores" element={<PainelIndicadores />} />
    <Route path="meus-prompts" element={<MeusPrompts />} />
    <Route path="prompts-tjma" element={<PromptsTjma />} />
    <Route path="*" element={<EmDesenvolvimento />} />
  </Route>
)
