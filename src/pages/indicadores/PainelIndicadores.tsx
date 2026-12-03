import { AlertOctagon, AlertTriangle, ArrowDownRight, ArrowUpRight, Check, CheckCircle2, ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  BarList,
  ChartCard,
  Funnel,
  Heatmap,
  Legend,
  LineChart,
  SegmentedBar,
  Sparkline,
  StackedColumns,
  fmt,
  fmtCompact,
  fmtPct,
  ink,
  series,
  status,
} from '@/components/charts'
import { Footer } from '@/components/layout'
import { Badge, Chart } from '@/components/spell'
import { cn } from '@/lib/cn'
import {
  getIndicadores,
  grauOptions,
  heatCols,
  heatRows,
  ranges,
  type GrauKey,
  type RangeKey,
} from '@/data/indicadores'

/* ---------- Figuras ---------- */

function Delta({ value, prev, upIsGood = true, format }: { value: number; prev: number; upIsGood?: boolean; format?: (d: number) => string }) {
  const diff = (value - prev) / prev
  const up = diff >= 0
  const good = up === upIsGood
  const Icon = up ? ArrowUpRight : ArrowDownRight
  return (
    <span className="inline-flex items-center gap-1 text-sm" style={{ color: good ? ink.deltaGood : ink.deltaBad }}>
      <Icon size={15} strokeWidth={2} />
      {format ? format(value - prev) : `${up ? '+' : '−'}${fmtPct(Math.abs(diff), 1)}`}
      <span className="text-slate-gray">vs. período anterior</span>
    </span>
  )
}

function StatTile({ label, value, children, spark }: { label: string; value: string; children: React.ReactNode; spark: number[] }) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-card border border-line bg-paper-white p-5">
      <p className="text-sm text-slate-gray">{label}</p>
      <div className="flex items-end justify-between gap-3">
        <p className="text-[30px] leading-none font-w480 tracking-[-0.02em]">{value}</p>
        <Sparkline values={spark} width={96} height={32} />
      </div>
      {children}
    </div>
  )
}

/* ---------- Status ---------- */

function StatusBadge({ ratio }: { ratio: number }) {
  const s =
    ratio >= 0.9
      ? { label: 'Na meta', variant: 'success' as const, Icon: CheckCircle2 }
      : ratio >= 0.7
        ? { label: 'Atenção', variant: 'warning' as const, Icon: AlertTriangle }
        : { label: 'Crítico', variant: 'critical' as const, Icon: AlertOctagon }
  return (
    <Badge variant={s.variant} size="lg">
      <s.Icon size={14} />
      {s.label}
    </Badge>
  )
}

function Meter({ ratio }: { ratio: number }) {
  const [fill, track] =
    // Na meta = verde · Atenção = azul-céu · Crítico = vermelho (sempre com ícone + rótulo ao lado)
    ratio >= 0.9
      ? [status.good, 'var(--color-success-50)']
      : ratio >= 0.7
        ? [status.warning, 'var(--color-sky-100)']
        : [status.critical, '#f8d4d4']
  return (
    <span className="flex items-center gap-3">
      <span className="h-2 w-28 rounded-full" style={{ background: track }}>
        <span className="block h-2 rounded-full" style={{ width: `${Math.min(1, ratio) * 100}%`, background: fill }} />
      </span>
      <span className="w-11 text-right text-sm tabular-nums">{fmtPct(ratio)}</span>
    </span>
  )
}

/* ---------- Filtros ---------- */

function RangeFilter({ value, onChange }: { value: RangeKey; onChange: (r: RangeKey) => void }) {
  return (
    <div role="radiogroup" aria-label="Período" className="flex rounded-full bg-paper-white p-1 ring-1 ring-line">
      {ranges.map((r) => {
        const active = r.key === value
        return (
          <button
            key={r.key}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(r.key)}
            className={cn(
              'flex h-8 items-center gap-1.5 rounded-full px-3.5 text-sm transition-colors',
              active ? 'bg-brand-600 text-paper-white' : 'text-slate-gray hover:bg-fog-white hover:text-ink-black',
            )}
          >
            {active && <Check size={14} strokeWidth={2.5} />}
            {r.label}
          </button>
        )
      })}
    </div>
  )
}

function GrauFilter({ value, onChange }: { value: GrauKey; onChange: (g: GrauKey) => void }) {
  return (
    <label className="relative">
      <span className="sr-only">Grau</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as GrauKey)}
        className="h-10 appearance-none rounded-full border border-line bg-paper-white pr-10 pl-4 text-sm outline-none focus:border-brand-500"
      >
        {grauOptions.map((g) => (
          <option key={g.key} value={g.key}>{g.label}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute top-3 right-4 text-slate-gray" />
    </label>
  )
}

/* ---------- Página ---------- */

const acervoColors = [series.blue, series.sky, series.indigo, ink.neutral]

export function PainelIndicadores() {
  const [range, setRange] = useState<RangeKey>('30d')
  const [grau, setGrau] = useState<GrauKey>('todos')
  const [refetching, setRefetching] = useState(false)
  const data = useMemo(() => getIndicadores(range, grau), [range, grau])
  const rangeLabel = ranges.find((r) => r.key === range)!.label

  // Recarga mantém o quadro anterior com opacidade reduzida — sem skeleton, sem salto.
  useEffect(() => {
    setRefetching(true)
    const t = setTimeout(() => setRefetching(false), 350)
    return () => clearTimeout(t)
  }, [range, grau])

  const tokenSeries = [
    { key: '1', label: '1º grau', color: series.blue, values: data.tokens['1'] },
    { key: '2', label: '2º grau', color: series.sky, values: data.tokens['2'] },
  ].filter((s) => grau === 'todos' || s.key === grau)

  const lineSeries = [
    { key: 'geradas', label: 'Geradas', color: series.blue, values: data.minutasGeradas },
    { key: 'assinadas', label: 'Assinadas', color: series.sky, values: data.minutasAssinadas },
  ]

  const { stats } = data

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-page flex-1 px-8 pt-10">
        {/* Título */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-heading tracking-[-0.66px]">
              Painel de <em>indicadores</em>
            </h1>
            <p className="mt-2 text-body text-slate-gray">
              Uso da ANA e produtividade das unidades · últimos {rangeLabel} · dados simulados
            </p>
          </div>
        </div>

        {/* Filtros: uma linha, acima de tudo o que eles afetam */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <RangeFilter value={range} onChange={setRange} />
          <GrauFilter value={grau} onChange={setGrau} />
        </div>

        <div className={cn('mt-6 flex flex-col gap-6 transition-opacity duration-200', refetching && 'opacity-50')}>
          {/* Figura principal + tiles */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="flex flex-col justify-between gap-6 rounded-card bg-brand-50 p-7 text-brand-900 shadow-brand-soft lg:col-span-4">
              <p className="text-[15px]">Processos movimentados com apoio da ANA</p>
              <div>
                <p className="text-[64px] leading-none font-w480 tracking-[-0.03em]">{fmt(stats.processos.value)}</p>
                <Chart
                  key={`${range}-${grau}`}
                  className="mt-5 [--spell-badge:oklch(from_var(--color-brand-500)_l_c_h_/_0.18)] [--spell-line:oklch(from_var(--color-brand-500)_l_c_h_/_0.35)]"
                  data={data.minutasGeradas.map((m) => Math.round(m * 2.4))}
                  labels={data.labels}
                  name="Processos"
                  color={ink.hero}
                  width={640}
                  tickCount={4}
                  formatValue={(v) => fmt(v)}
                />
                <p className="mt-4 text-sm">
                  {stats.processos.value >= stats.processos.prev ? '↑' : '↓'}{' '}
                  {fmtPct(Math.abs(stats.processos.value - stats.processos.prev) / stats.processos.prev, 1)} vs. período anterior
                </p>
              </div>
              <p className="text-sm leading-relaxed opacity-80">
                Equivale a ~{fmt(Math.round(stats.processos.value / (ranges.find((r) => r.key === range)!.points * ranges.find((r) => r.key === range)!.perPoint)))} processos por dia
                em {grauOptions.find((g) => g.key === grau)!.label.toLowerCase()}.
              </p>
            </section>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              <StatTile label="Minutas geradas" value={fmtCompact(stats.minutas.value)} spark={stats.minutas.spark}>
                <Delta value={stats.minutas.value} prev={stats.minutas.prev} />
              </StatTile>
              <StatTile label="Taxa de aceitação" value={fmtPct(stats.aceitacao.value, 1)} spark={stats.aceitacao.spark}>
                <Delta
                  value={stats.aceitacao.value}
                  prev={stats.aceitacao.prev}
                  format={(d) => `${d >= 0 ? '+' : '−'}${(Math.abs(d) * 100).toFixed(1).replace('.', ',')} p.p.`}
                />
              </StatTile>
              <StatTile label="Tempo médio por minuta" value={`${stats.tempo.value.toFixed(1).replace('.', ',')} min`} spark={stats.tempo.spark}>
                <Delta value={stats.tempo.value} prev={stats.tempo.prev} upIsGood={false} />
              </StatTile>
              <StatTile label="Tokens consumidos" value={fmtCompact(stats.tokens.value)} spark={stats.tokens.spark}>
                <Delta value={stats.tokens.value} prev={stats.tokens.prev} upIsGood={false} />
              </StatTile>
            </div>
          </div>

          {/* Tendência + funil */}
          <div className="grid gap-6 lg:grid-cols-12">
            <ChartCard
              className="lg:col-span-8"
              title="Minutas geradas e assinadas"
              subtitle={`Por ${ranges.find((r) => r.key === range)!.unit === 'day' ? 'dia' : ranges.find((r) => r.key === range)!.unit === 'week' ? 'semana' : 'mês'}`}
              legend={<Legend items={lineSeries.map((s) => ({ label: s.label, color: s.color, shape: 'line' }))} />}
              table={{
                columns: ['Período', 'Geradas', 'Assinadas'],
                rows: data.labels.map((l, i) => [l, fmt(data.minutasGeradas[i]), fmt(data.minutasAssinadas[i])]),
              }}
            >
              <LineChart labels={data.labels} series={lineSeries} ariaLabel="Minutas geradas e assinadas ao longo do tempo" />
            </ChartCard>

            <ChartCard
              className="lg:col-span-4"
              title="Funil de minutas"
              subtitle="Da solicitação à assinatura"
              table={{ columns: ['Etapa', 'Minutas'], rows: data.funnel.map((s) => [s.label, fmt(s.value)]) }}
            >
              <Funnel stages={data.funnel} />
            </ChartCard>
          </div>

          {/* Tokens + ferramentas */}
          <div className="grid gap-6 lg:grid-cols-12">
            <ChartCard
              className="lg:col-span-7"
              title="Tokens consumidos por grau"
              subtitle="Estimativa de consumo de IA"
              legend={tokenSeries.length > 1 ? <Legend items={tokenSeries.map((s) => ({ label: s.label, color: s.color }))} /> : undefined}
              table={{
                columns: ['Período', ...tokenSeries.map((s) => s.label), 'Total'],
                rows: data.labels.map((l, i) => [
                  l,
                  ...tokenSeries.map((s) => fmt(s.values[i])),
                  fmt(tokenSeries.reduce((a, s) => a + s.values[i], 0)),
                ]),
              }}
            >
              <StackedColumns labels={data.labels} series={tokenSeries} ariaLabel="Tokens consumidos por grau" />
            </ChartCard>

            <ChartCard
              className="lg:col-span-5"
              title="Uso por ferramenta"
              subtitle="Interações no período"
              table={{ columns: ['Ferramenta', 'Interações'], rows: [...data.tools].sort((a, b) => b.value - a.value).map((t) => [t.label, fmt(t.value)]) }}
            >
              <BarList items={data.tools} color={series.blue} />
            </ChartCard>
          </div>

          {/* Heatmap + acervo */}
          <div className="grid gap-6 lg:grid-cols-12">
            <ChartCard
              className="lg:col-span-7"
              title="Quando a ANA é mais usada"
              subtitle="Interações por dia da semana e hora"
              table={{
                columns: ['Dia', ...heatCols],
                rows: heatRows.map((d, i) => [d, ...data.heatmap[i].map(fmt)]),
              }}
            >
              <Heatmap rows={heatRows} cols={heatCols} values={data.heatmap} unit="interações" />
            </ChartCard>

            <ChartCard
              className="lg:col-span-5"
              title="Composição do acervo"
              subtitle={`${fmt(data.acervo.reduce((a, b) => a + b.value, 0))} processos aguardando`}
              table={{ columns: ['Situação', 'Processos'], rows: data.acervo.map((a) => [a.label, fmt(a.value)]) }}
            >
              <SegmentedBar legend={false} parts={data.acervo.map((a, i) => ({ ...a, color: acervoColors[i] }))} />
              <ul className="mt-6 flex flex-col divide-y divide-line">
                {data.acervo.map((a, i) => (
                  <li key={a.label} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="flex items-center gap-2">
                      <span className="size-2.5 rounded-[3px]" style={{ background: acervoColors[i] }} />
                      {a.label}
                    </span>
                    <span className="font-w480 tabular-nums">{fmt(a.value)}</span>
                  </li>
                ))}
              </ul>
            </ChartCard>
          </div>

          {/* Produtividade por unidade */}
          <section className="rounded-card border border-line bg-paper-white p-6">
            <h2 className="text-[17px] font-w480">Produtividade por unidade</h2>
            <p className="mt-0.5 text-sm text-slate-gray">Minutas assinadas em relação à meta do período</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="text-left text-slate-gray">
                  <tr className="border-b border-line">
                    <th className="py-2.5 pr-4 font-normal">Unidade</th>
                    <th className="py-2.5 pr-4 text-right font-normal">Minutas</th>
                    <th className="py-2.5 pr-4 text-right font-normal">Meta</th>
                    <th className="py-2.5 pr-4 text-right font-normal">Tempo médio</th>
                    <th className="py-2.5 pr-4 font-normal">Atingimento</th>
                    <th className="py-2.5 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data.units].sort((a, b) => b.atingido - a.atingido).map((u) => (
                    <tr key={u.unidade} className="border-b border-line last:border-0">
                      <td className="py-3 pr-4">{u.unidade}</td>
                      <td className="py-3 pr-4 text-right tabular-nums">{fmt(u.minutas)}</td>
                      <td className="py-3 pr-4 text-right text-slate-gray tabular-nums">{fmt(u.meta)}</td>
                      <td className="py-3 pr-4 text-right tabular-nums">{u.tempo} min</td>
                      <td className="py-3 pr-4"><Meter ratio={u.atingido} /></td>
                      <td className="py-3"><StatusBadge ratio={u.atingido} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  )
}
