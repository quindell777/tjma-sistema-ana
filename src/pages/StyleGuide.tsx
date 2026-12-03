import { Section } from '@/components/layout'
import {
  Badge,
  BarsSpinner,
  BlurReveal,
  CopyButton,
  FallbackAvatar,
  Kbd,
  LabelInput,
  ShimmerText,
  WordsStagger,
} from '@/components/spell'
import { Button, Card, Heading, Subheading, TextLink } from '@/components/ui'

const swatches = [
  ['ink-black', '#222b33'],
  ['canvas', '#f0f1f5'],
  ['mist-gray', '#eef0f3'],
  ['slate-gray', '#6f7884'],
  ['brand-50', '#edf5fc'],
  ['brand-500', '#1a8ad5'],
  ['brand-600', '#1d84c5'],
  ['brand-700', '#1e6b9a'],
  ['sky-400', '#4cb3e8'],
  ['indigo-400', '#6d5fdc'],
  ['brand-900', '#133f5c'],
  ['success', '#1aa04f'],
] as const

export function StyleGuide() {
  return (
    <>
      <Section>
        <p className="text-sm text-ash-gray">Fundamentos</p>
        <Heading size="lg" className="mt-2">Guia de <em>estilo</em></Heading>
        <div className="mt-10 grid grid-cols-3 gap-4 md:grid-cols-6">
          {swatches.map(([name, hex]) => (
            <div key={name} className="flex flex-col gap-2">
              <div className="h-14 rounded-card-sm border border-line" style={{ background: hex }} />
              <span className="text-sm">{name}</span>
              <span className="text-sm text-slate-gray">{hex}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="fog">
        <Heading size="md">Tipografia</Heading>
        <div className="mt-8 flex flex-col gap-4">
          <p className="font-serif text-heading-lg">Heading <em>64</em></p>
          <p className="font-serif text-heading">Heading 44</p>
          <Subheading>Subheading 26 · peso 450</Subheading>
          <p className="text-body">Body 17 — texto corrido padrão.</p>
          <p className="text-caption text-slate-gray">Caption 15 — texto auxiliar.</p>
        </div>
      </Section>

      <Section>
        <Heading size="md">Componentes <em>ANA</em></Heading>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button>Nova conversa</Button>
          <Button variant="ghost">Atualizar</Button>
          <Button variant="soft">Suave</Button>
          <Button variant="filled">Escuro</Button>
          <TextLink href="#">Saiba mais</TextLink>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="px-6 py-8">
            <p className="text-body-lg font-medium">Cartão neutro</p>
            <p className="mt-2 text-base">Plano, raio 24px, sem sombra.</p>
          </Card>
          <Card tone="accent" className="p-8">
            <p className="text-heading-sm font-w450">Destaque editorial</p>
            <p className="mt-3 text-lg font-w430">Use no máximo um por página.</p>
          </Card>
        </div>
      </Section>

      <Section bg="fog">
        <Heading size="md">Componentes <em>Spell</em></Heading>
        <p className="mt-2 text-body text-slate-gray">Do registro @spell, adaptados à paleta ANA.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card tone="white" className="flex flex-col gap-4 p-6">
            <p className="text-sm text-ash-gray">Badge</p>
            <div className="flex flex-wrap gap-2">
              <Badge>PJe 1º/2º grau</Badge>
              <Badge variant="brand">Minutadora</Badge>
              <Badge variant="sky">Azul-céu</Badge>
              <Badge variant="indigo">Índigo</Badge>
              <Badge variant="success">Na meta</Badge>
              <Badge variant="warning">Atenção</Badge>
              <Badge variant="critical">Crítico</Badge>
              <Badge variant="outline">Contorno</Badge>
            </div>
          </Card>

          <Card tone="white" className="flex flex-col gap-4 p-6">
            <p className="text-sm text-ash-gray">Kbd · CopyButton · BarsSpinner</p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1"><Kbd keys={[{ display: '⇧', key: 'shift' }, { display: '↵', key: 'enter' }]} /> quebra linha</span>
              <span className="flex items-center gap-1"><Kbd keys={['ctrl', 'k']} listenToKeyboard /> busca</span>
              <span className="flex items-center gap-1 rounded-md bg-brand-50 pl-2 font-mono text-[13px] text-brand-700">23799037 <CopyButton value="23799037" size="sm" /></span>
              <BarsSpinner size={18} color="var(--color-brand-600)" />
            </div>
          </Card>

          <Card tone="white" className="flex flex-col gap-4 p-6">
            <p className="text-sm text-ash-gray">FallbackAvatar · LabelInput</p>
            <div className="flex items-center gap-3">
              {['Giuliano Vinhais', 'Maria Souza', 'João Pereira', 'Ana Lima'].map((n) => (
                <FallbackAvatar key={n} name={n} size={40} />
              ))}
            </div>
            <LabelInput label="Número CNJ" placeholder=" " />
            <LabelInput label="Senha do PJe" type="password" placeholder=" " />
          </Card>

          <Card tone="white" className="flex flex-col gap-4 p-6">
            <p className="text-sm text-ash-gray">ShimmerText · WordsStagger · BlurReveal</p>
            <ShimmerText className="text-slate-gray" delay={0}>ANA está analisando…</ShimmerText>
            <WordsStagger inView>Minuta gerada com base no despacho de mero expediente.</WordsStagger>
            <BlurReveal as="p" inView className="font-serif text-heading-sm">Como posso ajudar?</BlurReveal>
          </Card>
        </div>
      </Section>
    </>
  )
}
