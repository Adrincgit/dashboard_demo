import {
  BriefcaseBusiness,
  CircleDollarSign,
  Megaphone,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatCompactCurrency, formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';

interface SalesAnalyticsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

interface SalesHeroStat {
  label: string;
  value: string;
  note: string;
}

interface SalesCanvasData {
  heroStats: SalesHeroStat[];
  quotaPace: number;
  momentum: Array<{ label: string; booked: number; pipeline: number; quota: number }>;
  stageHealth: Array<{ stage: string; value: number; stalled: number; target: number }>;
  radar: Array<{ metric: string; score: number }>;
  heatmap: Array<{ label: string; values: Array<{ channel: string; value: number }> }>;
  deals: Array<{ company: string; owner: string; stage: string; amount: number; confidence: number; age: string }>;
  sparks: number[][];
}

const tooltipContentStyle = {
  borderRadius: 18,
  border: '1px solid var(--dashboard-border)',
  background: 'var(--dashboard-surface)',
  color: 'var(--dashboard-text)',
  boxShadow: 'var(--dashboard-shadow)',
};

const chartTick = {
  fill: 'var(--dashboard-text-muted)',
  fontSize: 12,
};

const roundTo = (value: number, decimals = 1) => {
  const multiplier = 10 ** decimals;
  return Math.round(value * multiplier) / multiplier;
};

const formatPlainNumber = (value: number) => new Intl.NumberFormat('en-US').format(Math.round(value));

function buildSalesCanvasData(snapshot: DashboardSnapshot, filters: FilterState): SalesCanvasData {
  const revenueMetric = snapshot.metrics[0];
  const sqlMetric = snapshot.metrics[1];
  const winRateMetric = snapshot.metrics[2];
  const quotaMetric = snapshot.metrics[3];
  const paceBase = quotaMetric.format === 'percent' ? quotaMetric.value : 82;
  const quotaPace = Math.min(99, Math.max(52, roundTo(paceBase + 5)));
  const rangeAmplifier = filters.range === '90D' ? 1.28 : filters.range === '7D' ? 0.82 : 1;
  const regionAmplifier =
    filters.region === 'north-america' ? 1.12 : filters.region === 'latam' ? 0.9 : filters.region === 'europe' ? 0.96 : 1;

  const momentum = snapshot.trend.map((point, index) => ({
    label: point.label,
    booked: Math.round(point.revenue * 10.5 * rangeAmplifier),
    pipeline: Math.round(point.revenue * 15.8 * rangeAmplifier * (1.06 + index * 0.02)),
    quota: Math.round(point.target * 12.4 * rangeAmplifier * regionAmplifier),
  }));

  const stageHealth = snapshot.funnel.map((point, index) => ({
    stage: point.stage,
    value: point.value,
    stalled: Math.max(6, Math.round(point.value * (0.05 + index * 0.012))),
    target: Math.round(point.value * (1.08 + index * 0.035)),
  }));

  const radar = [
    { metric: 'Coverage', score: Math.min(96, Math.round(quotaPace + 4)) },
    { metric: 'Velocity', score: Math.min(94, Math.round((winRateMetric.value || 0) * 2.1)) },
    { metric: 'Quality', score: Math.min(92, Math.round((sqlMetric.value || 0) / 8.6)) },
    { metric: 'Forecast', score: Math.min(95, Math.round((revenueMetric.value || 0) / 26000)) },
    { metric: 'Expansion', score: filters.segment === 'enterprise' ? 88 : 72 },
    { metric: 'Discipline', score: filters.industry === 'saas' ? 86 : 78 },
  ];

  const heroStats = [
    {
      label: 'Open pipeline',
      value: formatCompactCurrency(stageHealth[0]?.value ? stageHealth[0].value * 820 : 0),
      note: '3.4x de cobertura sobre cuota activa',
    },
    {
      label: 'New wins',
      value: formatPlainNumber(stageHealth[stageHealth.length - 1]?.value ?? 0),
      note: 'Deals cerrados en el periodo',
    },
    {
      label: 'Average cycle',
      value: `${filters.segment === 'smb' ? 18 : filters.segment === 'enterprise' ? 42 : 31} days`,
      note: 'Tiempo medio de cierre',
    },
    {
      label: 'Expansion mix',
      value: `${filters.industry === 'saas' ? 26 : 18}%`,
      note: 'Revenue desde cuentas existentes',
    },
  ];

  const heatmapBase = [
    ['North America', [88, 74, 61, 54]],
    ['LATAM', [64, 69, 42, 38]],
    ['Europe', [57, 51, 46, 34]],
    ['Partners', [42, 47, 71, 63]],
  ] as const;

  const heatmap = heatmapBase.map(([label, values], rowIndex) => ({
    label,
    values: values.map((value, columnIndex) => ({
      channel: ['Outbound', 'Inbound', 'Partners', 'Expansion'][columnIndex],
      value: Math.min(97, Math.max(16, Math.round(value * regionAmplifier * (1 + rowIndex * 0.02)))),
    })),
  }));

  const deals = [
    {
      company: 'Northstar Commerce',
      owner: 'Diego Navarro',
      stage: 'Proposal',
      amount: 148000,
      confidence: 72,
      age: '12d',
    },
    {
      company: 'Vertex Logistics',
      owner: 'Maria Garcia',
      stage: 'Negotiation',
      amount: 214000,
      confidence: 83,
      age: '19d',
    },
    {
      company: 'Atlas Retail Group',
      owner: 'Camila Ortiz',
      stage: 'Discovery',
      amount: 92000,
      confidence: 54,
      age: '7d',
    },
    {
      company: 'BluePeak Systems',
      owner: 'Daniel Brooks',
      stage: 'Champion Build',
      amount: 176000,
      confidence: 61,
      age: '26d',
    },
    {
      company: 'Wavefront Labs',
      owner: 'Pablo Reyes',
      stage: 'Security Review',
      amount: 132000,
      confidence: 67,
      age: '15d',
    },
  ].map((deal, index) => ({
    ...deal,
    amount: Math.round(deal.amount * rangeAmplifier * (1 + index * 0.04)),
  }));

  const baseSpark = snapshot.trend.map((point) => point.revenue);
  const sparks = [
    baseSpark.map((value, index) => Math.round(value * (0.96 + index * 0.02))),
    baseSpark.map((value, index) => Math.round(value * (0.74 + index * 0.03))),
    baseSpark.map((value, index) => Math.round(value * (0.52 + index * 0.015))),
    baseSpark.map((value, index) => Math.round(value * (0.34 + index * 0.018))),
  ];

  return {
    heroStats,
    quotaPace,
    momentum,
    stageHealth,
    radar,
    heatmap,
    deals,
    sparks,
  };
}

export default function SalesAnalyticsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: SalesAnalyticsCanvasProps) {
  const salesCanvas = buildSalesCanvasData(snapshot, filters);
  const sparkColors = ['#315dff', '#10b981', '#7c5cff', '#f59e0b'];
  const metricIcons = [CircleDollarSign, BriefcaseBusiness, Target, Trophy];
  const stageCardColors = ['#315dff', '#4f7bff', '#10b981', '#7c5cff', '#f59e0b'];

  return (
    <div className="w-full space-y-4">
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.42fr)_360px]">
        <article className="dashboard-surface overflow-hidden">
          <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#0f172a_0%,#1c2f61_54%,#315dff_100%)] px-5 py-5 text-white md:px-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72">
                    <Zap size={14} />
                    Sales room
                  </div>
                  <h2 className="text-3xl font-bold tracking-[-0.05em]">{snapshot.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-white/78 md:text-base">
                    {snapshot.subtitle} Esta vista cambia el foco hacia cobertura, deal motion, salud del pipeline y ritmo real de cierre.
                  </p>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.08)] p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/62">
                    Quota pace
                  </p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-4xl font-semibold tracking-[-0.05em]">{salesCanvas.quotaPace}%</span>
                    <span className="mb-1 text-sm text-white/68">attainment rhythm</span>
                  </div>
                  <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/12">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#60a5fa_0%,#a78bfa_50%,#34d399_100%)]"
                      style={{ width: `${salesCanvas.quotaPace}%` }}
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-white/70">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-white/48">Forecast</p>
                      <p className="mt-1 text-base font-semibold text-white">Committed</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-white/48">Attention</p>
                      <p className="mt-1 text-base font-semibold text-white">Late-stage friction</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {salesCanvas.heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[22px] border border-white/10 bg-[rgba(255,255,255,0.08)] px-4 py-4 backdrop-blur"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/56">
                      {item.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-white/68">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[var(--dashboard-surface)] px-5 py-4 md:px-6">
            <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
          </div>
        </article>

        <article className="dashboard-surface flex flex-col gap-4 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Deal desk
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Deals requiring attention
              </h3>
            </div>
            <span className="rounded-full bg-[rgba(49,93,255,0.08)] px-3 py-1.5 text-xs font-semibold text-[#315dff]">
              Live view
            </span>
          </div>

          <div className="space-y-3">
            {salesCanvas.deals.slice(0, 3).map((deal) => (
              <div
                key={deal.company}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-[var(--dashboard-text)]">{deal.company}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{deal.owner}</p>
                  </div>
                  <span className="rounded-full bg-[rgba(49,93,255,0.08)] px-2.5 py-1 text-xs font-semibold text-[#315dff]">
                    {deal.stage}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--dashboard-text-muted)]">
                      Amount
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                      {formatCompactCurrency(deal.amount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--dashboard-text-muted)]">
                      Confidence
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[var(--dashboard-text)]">
                      {deal.confidence}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {snapshot.metrics.map((metric, index) => {
          const Icon = metricIcons[index] ?? CircleDollarSign;
          const color = sparkColors[index] ?? '#315dff';
          const sparkData = salesCanvas.sparks[index]?.map((value, valueIndex) => ({
            point: valueIndex,
            value,
          })) ?? [];

          return (
            <article key={metric.label} className="dashboard-surface overflow-hidden">
              <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--dashboard-text-soft)]">{metric.label}</p>
                  <div className="mt-2 text-[2rem] font-semibold leading-none tracking-[-0.05em] text-[var(--dashboard-text)]">
                    {formatMetricValue(metric.value, metric.format)}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[var(--dashboard-positive)]">
                    {metric.delta > 0 ? '+' : ''}
                    {metric.delta}% vs prior
                  </p>
                </div>
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${color}14`, color }}
                >
                  <Icon size={20} />
                </span>
              </div>

              <div className="h-[86px] border-t border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-3 py-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparkData} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`sales-spark-${index}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity={0.26} />
                        <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <Tooltip contentStyle={tooltipContentStyle} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={color}
                      strokeWidth={2.5}
                      fill={`url(#sales-spark-${index})`}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.52fr)_360px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Revenue command
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                Bookings, pipeline and quota motion
              </h3>
              <p className="mt-2 text-sm text-[var(--dashboard-text-soft)]">
                Vista compuesta para leer ritmo de cierre, cobertura y cumplimiento en el mismo lienzo.
              </p>
            </div>
            <span className="rounded-full bg-[rgba(49,93,255,0.08)] px-3 py-1.5 text-xs font-semibold text-[#315dff]">
              Momentum
            </span>
          </div>

          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={salesCanvas.momentum} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="sales-pipeline-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <YAxis tick={chartTick} axisLine={false} tickLine={false} width={54} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Bar dataKey="booked" barSize={24} radius={[10, 10, 0, 0]} fill="#315dff" isAnimationActive={false} />
                <Area
                  type="monotone"
                  dataKey="pipeline"
                  stroke="#a78bfa"
                  strokeWidth={2}
                  fill="url(#sales-pipeline-fill)"
                  isAnimationActive={false}
                />
                <Line type="monotone" dataKey="quota" stroke="#10b981" strokeWidth={3} dot={{ r: 3 }} isAnimationActive={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Deal quality
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Commercial health radar
            </h3>
            <p className="mt-2 text-sm text-[var(--dashboard-text-soft)]">
              Lectura sintetica de cobertura, velocidad y disciplina comercial.
            </p>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={salesCanvas.radar}>
                <PolarGrid stroke="var(--dashboard-border)" />
                <PolarAngleAxis dataKey="metric" tick={{ ...chartTick, fill: '#7185a6' }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar
                  dataKey="score"
                  stroke="#315dff"
                  fill="#315dff"
                  fillOpacity={0.28}
                  strokeWidth={2}
                  isAnimationActive={false}
                />
                <Tooltip contentStyle={tooltipContentStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Pipeline pressure
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Stalled opportunities by stage
              </h3>
            </div>
            <Target size={18} className="text-[#315dff]" />
          </div>

          <div className="grid gap-3">
            {salesCanvas.stageHealth.map((stage, index) => (
              <div
                key={stage.stage}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-[var(--dashboard-text)]">{stage.stage}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                      {stage.stalled} deals stalled | target {stage.target}
                    </p>
                  </div>
                  <p className="text-lg font-semibold text-[var(--dashboard-text)]">
                    {formatPlainNumber(stage.value)}
                  </p>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[var(--dashboard-surface)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, Math.round((stage.value / stage.target) * 100))}%`,
                      backgroundColor: stageCardColors[index] ?? '#315dff',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Channel mix
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Revenue heatmap by source
              </h3>
            </div>
            <Megaphone size={18} className="text-[#a855f7]" />
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] gap-2">
              <span />
              {salesCanvas.heatmap[0]?.values.map((cell) => (
                <span
                  key={cell.channel}
                  className="rounded-xl px-2 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[var(--dashboard-text-muted)]"
                >
                  {cell.channel}
                </span>
              ))}
            </div>

            {salesCanvas.heatmap.map((row) => (
              <div key={row.label} className="grid grid-cols-[120px_repeat(4,minmax(0,1fr))] gap-2">
                <div className="flex items-center text-sm font-medium text-[var(--dashboard-text)]">{row.label}</div>
                {row.values.map((cell) => (
                  <div
                    key={cell.channel}
                    className="rounded-2xl border border-[rgba(49,93,255,0.08)] px-3 py-4 text-center"
                    style={{
                      background: `linear-gradient(135deg, rgba(49, 93, 255, ${0.18 + cell.value / 220}), rgba(167, 139, 250, ${0.12 + cell.value / 260}))`,
                    }}
                  >
                    <p className="text-xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                      {cell.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--dashboard-text-soft)]">
                      score
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-surface p-5 md:p-6">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Opportunity table
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
              Deal desk with confidence and cycle age
            </h3>
            <p className="mt-2 text-sm text-[var(--dashboard-text-soft)]">
              Tabla corta y accionable para que la demo no dependa solo de charts.
            </p>
          </div>
          <span className="rounded-full bg-[rgba(16,185,129,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--dashboard-positive)]">
            {salesCanvas.deals.length} tracked deals
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                <th className="px-3">Company</th>
                <th className="px-3">Owner</th>
                <th className="px-3">Stage</th>
                <th className="px-3">Amount</th>
                <th className="px-3">Confidence</th>
                <th className="px-3">Age</th>
              </tr>
            </thead>
            <tbody>
              {salesCanvas.deals.map((deal) => (
                <tr key={deal.company} className="rounded-2xl bg-[var(--dashboard-surface-soft)] text-sm">
                  <td className="rounded-l-2xl px-3 py-4 font-semibold text-[var(--dashboard-text)]">
                    {deal.company}
                  </td>
                  <td className="px-3 py-4 text-[var(--dashboard-text-soft)]">{deal.owner}</td>
                  <td className="px-3 py-4">
                    <span className="rounded-full bg-[rgba(49,93,255,0.08)] px-2.5 py-1 text-xs font-semibold text-[#315dff]">
                      {deal.stage}
                    </span>
                  </td>
                  <td className="px-3 py-4 font-semibold text-[var(--dashboard-text)]">
                    {formatCompactCurrency(deal.amount)}
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-[var(--dashboard-surface)]">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,#315dff_0%,#10b981_100%)]"
                          style={{ width: `${deal.confidence}%` }}
                        />
                      </div>
                      <span className="font-semibold text-[var(--dashboard-text)]">{deal.confidence}%</span>
                    </div>
                  </td>
                  <td className="rounded-r-2xl px-3 py-4 text-[var(--dashboard-text-soft)]">{deal.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
