import { Navigate, Route } from 'react-router-dom'
import { EmDesenvolvimento } from '@/pages/EmDesenvolvimento'
import { PainelIndicadores } from '@/pages/indicadores/PainelIndicadores'
import { MeusPrompts, PromptsTjma } from '@/pages/prompts'
import { AssistenteConversa } from './Assistente'
import { HomeConversa } from './Home'
import { ShellConversa } from './Shell'

/** Versão C — conversa primeiro, doca flutuante. */
export const routesV3 = (
  <Route path="v3" element={<ShellConversa />}>
    <Route index element={<Navigate to="inicio" replace />} />
    <Route path="inicio" element={<HomeConversa />} />
    <Route path="assistente" element={<AssistenteConversa />} />
    <Route path="indicadores" element={<PainelIndicadores />} />
    <Route path="meus-prompts" element={<MeusPrompts />} />
    <Route path="prompts-tjma" element={<PromptsTjma />} />
    <Route path="*" element={<EmDesenvolvimento />} />
  </Route>
)
