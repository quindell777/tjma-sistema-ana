import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout'
import { AssistenteAna } from '@/pages/assistente/AssistenteAna'
import { EmDesenvolvimento } from '@/pages/EmDesenvolvimento'
import { PainelPje } from '@/pages/home/PainelPje'
import { PainelIndicadores } from '@/pages/indicadores/PainelIndicadores'
import { Entrar } from '@/pages/entrar/Entrar'
import { MeusPrompts, PromptsTjma } from '@/pages/prompts'
import { StyleGuide } from '@/pages/StyleGuide'
import { routesV1 } from '@/versions/v1-topo/routes'
import { routesV2 } from '@/versions/v2-trilho/routes'
import { routesV3 } from '@/versions/v3-conversa/routes'
import { Versoes } from '@/versions/Versoes'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route index element={<Navigate to="/entrar" replace />} />
        <Route path="entrar" element={<Entrar />} />
        <Route path="versoes" element={<Versoes />} />
        {routesV1}
        {routesV2}
        {routesV3}
        <Route element={<AppShell />}>
          <Route path="inicio" element={<PainelPje />} />
          <Route path="assistente" element={<AssistenteAna />} />
          <Route path="indicadores" element={<PainelIndicadores />} />
          <Route path="meus-prompts" element={<MeusPrompts />} />
          <Route path="prompts-tjma" element={<PromptsTjma />} />
          <Route path="estilo" element={<StyleGuide />} />
          <Route path="*" element={<EmDesenvolvimento />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
