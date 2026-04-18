import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Megaphone,
  Settings2,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import {
  formatCompactCurrency,
  formatMetricValue,
  regionOptions,
  segmentOptions,
} from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';

interface ExecutiveOverviewCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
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

export default function ExecutiveOverviewCanvas({
  snapshot,
  filters,
  onFilterChange,
}: ExecutiveOverviewCanvasProps) {
  const topPerformer = snapshot.performers[0];
  const totalPipeline = snapshot.funnel[0]?.value ?? 0;
  const wonDeals = snapshot.funnel[snapshot.funnel.length - 1]?.value ?? 0;
  const winRate = totalPipeline ? Math.round((wonDeals / totalPipeline) * 100) : 0;

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden rounded-[22px]">
        <div className="px-5 py-5 text-white md:px-6" style={{ background: snapshot.bannerGradient }}>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/14">
                <BarChart3 size={24} />
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  {snapshot.accentLabel}
                </p>
                <h2 className="text-3xl font-bold tracking-[-0.04em]">{snapshot.title}</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-white/80 md:text-base">
                  {snapshot.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Rango', value: filters.range },
                {
                  label: 'Region',
                  value: regionOptions.find((item) => item.value === filters.region)?.label ?? 'Global',
                },
                {
                  label: 'Segmento',
                  value:
                    segmentOptions.find((item) => item.value === filters.segment)?.label ??
                    'Todos los segmentos',
                },
              ].map((item) => (
                <span key={item.label} className="rounded-full bg-white/12 px-3 py-2 text-xs font-medium text-white/90">
                  {item.label}: {item.value}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--dashboard-border)] bg-[var(--dashboard-surface)] px-5 py-4 md:px-6">
          <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {snapshot.metrics.map((metric, index) => {
          const iconMap = [CircleDollarSign, Users, Target, Trophy];
          const Icon = iconMap[index] ?? ArrowUpRight;

          return (
            <article key={metric.label} className="dashboard-surface p-5">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-accent)]">
                  <Icon size={20} />
                </span>
                <span className="rounded-full px-2.5 py-1 text-xs font-semibold text-[var(--dashboard-positive)]">
                  {metric.delta > 0 ? '+' : ''}
                  {metric.delta}%
                </span>
              </div>
              <div className="mt-5">
                <p className="mb-2 text-sm text-[var(--dashboard-text-soft)]">{metric.label}</p>
                <div className="dashboard-stat-value">{formatMetricValue(metric.value, metric.format)}</div>
                <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{metric.note}</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_340px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.trendPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.trendPanel.subtitle}
              </p>
            </div>
            <span className="rounded-full bg-[rgba(47,107,255,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--dashboard-accent)]">
              {snapshot.trendPanel.tag}
            </span>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.trend} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="executive-trend-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={snapshot.trendPanel.accentColor} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={snapshot.trendPanel.accentColor} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Area
                  type="monotone"
                  dataKey="target"
                  stroke={snapshot.trendPanel.targetColor}
                  strokeWidth={2}
                  fillOpacity={0}
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={snapshot.trendPanel.accentColor}
                  strokeWidth={3}
                  fill="url(#executive-trend-fill)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.summary.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.summary.subtitle}
              </p>
            </div>
            <Building2 size={18} className="text-[var(--dashboard-accent)]" />
          </div>

          <div className="space-y-3">
            {[
              {
                icon: BriefcaseBusiness,
                label: 'Pipeline activo',
                value: new Intl.NumberFormat('en-US').format(totalPipeline),
              },
              {
                icon: Target,
                label: 'Win rate',
                value: `${winRate}%`,
              },
              {
                icon: Trophy,
                label: 'Top performer',
                value: topPerformer?.name ?? 'Sin datos',
              },
              {
                icon: BrainCircuit,
                label: 'Best signal',
                value: filters.industry === 'saas' ? 'Expansion motion' : 'Revenue stability',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-4 py-4"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--dashboard-surface)] text-[var(--dashboard-accent)]">
                  <item.icon size={18} />
                </span>
                <div>
                  <p className="text-sm text-[var(--dashboard-text-soft)]">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold text-[var(--dashboard-text)]">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(320px,0.9fr)_minmax(320px,0.9fr)_minmax(320px,1fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.funnelPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.funnelPanel.subtitle}
              </p>
            </div>
            <Target size={18} className="text-[var(--dashboard-accent)]" />
          </div>

          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip contentStyle={tooltipContentStyle} />
                <Funnel dataKey="value" data={snapshot.funnel} isAnimationActive={false}>
                  <LabelList position="center" fill="#ffffff" stroke="none" dataKey="value" />
                  {snapshot.funnel.map((entry) => (
                    <Cell key={entry.stage} fill={entry.fill} />
                  ))}
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.goalsPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.goalsPanel.subtitle}
              </p>
            </div>
            <Settings2 size={18} className="text-[var(--dashboard-accent-2)]" />
          </div>

          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                data={snapshot.goals}
                innerRadius="28%"
                outerRadius="95%"
                barSize={14}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background dataKey="value" cornerRadius={12} isAnimationActive={false} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-1 grid gap-3">
            {snapshot.goals.map((goal) => (
              <div key={goal.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-[var(--dashboard-text-soft)]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: goal.fill }} />
                  {goal.label}
                </span>
                <span className="font-semibold text-[var(--dashboard-text)]">{goal.value}%</span>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.performersPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.performersPanel.subtitle}
              </p>
            </div>
            <Trophy size={18} className="text-[var(--dashboard-warning)]" />
          </div>

          <div className="space-y-4">
            {snapshot.performers.map((performer) => {
              const progress = Math.min(100, Math.round((performer.amount / performer.quota) * 100));

              return (
                <div key={performer.name} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(47,107,255,0.08)] text-xs font-semibold text-[var(--dashboard-accent)]">
                        {performer.initials}
                      </span>
                      <span className="truncate text-sm font-medium text-[var(--dashboard-text)]">
                        {performer.name}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[var(--dashboard-accent)]">
                      {formatCompactCurrency(performer.amount)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--dashboard-surface-soft)]">
                    <div
                      className="h-1.5 rounded-full bg-[var(--dashboard-accent)]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.categoryPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.categoryPanel.subtitle}
              </p>
            </div>
            <Megaphone size={18} className="text-[var(--dashboard-accent-3)]" />
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={snapshot.categories} margin={{ top: 5, right: 0, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} isAnimationActive={false}>
                  {snapshot.categories.map((entry) => (
                    <Cell key={entry.label} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                {snapshot.distributionPanel.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                {snapshot.distributionPanel.subtitle}
              </p>
            </div>
            <Users size={18} className="text-[var(--dashboard-accent-2)]" />
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={snapshot.categories}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {snapshot.categories.map((entry) => (
                    <Cell key={entry.label} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipContentStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid gap-3">
            {snapshot.categories.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-[var(--dashboard-text-soft)]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                  {item.label}
                </span>
                <span className="font-semibold text-[var(--dashboard-text)]">{item.value}%</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
