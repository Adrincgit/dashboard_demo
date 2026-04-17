import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarRange,
  ChevronRight,
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import {
  accountRows,
  activeDashboardNav,
  defaultFilters,
  executiveOverviewSnapshots,
  suiteBlueprint,
  type RangeKey,
} from '@/data/dashboard/executiveOverview';

const rangeTabs: RangeKey[] = ['7D', '30D', '90D'];

const toneClasses = {
  positive: 'text-[var(--dashboard-positive)]',
  warning: 'text-[var(--dashboard-warning)]',
  neutral: 'text-[var(--dashboard-text-soft)]',
};

const healthClasses: Record<string, string> = {
  Stable: 'text-[var(--dashboard-positive)]',
  Watchlist: 'text-[var(--dashboard-warning)]',
  Expansion: 'text-[var(--dashboard-accent-2)]',
};

export default function DashboardFoundationApp() {
  const [activeRange, setActiveRange] = useState<RangeKey>('30D');
  const snapshot = useMemo(() => executiveOverviewSnapshots[activeRange], [activeRange]);

  return (
    <div className="mx-auto min-h-screen max-w-[var(--dashboard-shell-max)] px-4 py-4 text-[var(--dashboard-text)] md:px-6 lg:px-8">
      <div className="grid min-h-[calc(100vh-2rem)] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="dashboard-surface flex flex-col justify-between p-5 lg:p-6">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="dashboard-chip w-fit" data-active="true">
                <Sparkles size={14} />
                Dashboard demo foundation
              </div>
              <div>
                <p className="dashboard-label mb-2">Enterprise Analytics Suite</p>
                <h1 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                  Product shell rebuilt for a curated dashboard experience.
                </h1>
              </div>
            </div>

            <nav className="space-y-3">
              <p className="dashboard-label">Active dashboard</p>
              {activeDashboardNav.map((item) => (
                <div
                  key={item.label}
                  className="dashboard-surface-soft rounded-[18px] px-4 py-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(104,165,255,0.12)] text-[var(--dashboard-accent)]">
                        <LayoutDashboard size={18} />
                      </span>
                      <span className="font-medium text-[var(--dashboard-text)]">{item.label}</span>
                    </div>
                    <ChevronRight size={16} className="text-[var(--dashboard-text-muted)]" />
                  </div>
                  <p className="text-sm leading-6 text-[var(--dashboard-text-soft)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </nav>

            <section className="space-y-3">
              <p className="dashboard-label">Foundation checkpoints</p>
              <div className="space-y-3">
                {[
                  'Legacy portfolio routes detached from the main entry.',
                  'Dashboard-first folder architecture introduced.',
                  'Visual token system defined for enterprise UI.',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[18px] border border-[rgba(145,176,255,0.12)] bg-[rgba(255,255,255,0.025)] px-4 py-3 text-sm leading-6 text-[var(--dashboard-text-soft)]"
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--dashboard-accent-2)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="dashboard-surface-soft mt-8 rounded-[20px] p-4">
            <p className="dashboard-label mb-3">Next modules</p>
            <div className="flex flex-wrap gap-2">
              {suiteBlueprint.slice(0, 4).map((module) => (
                <span key={module} className="dashboard-chip">
                  {module}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <main className="space-y-4">
          <header className="dashboard-surface flex flex-col gap-5 p-5 md:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div className="max-w-3xl space-y-3">
                <p className="dashboard-label">Executive Overview</p>
                <h2 className="text-3xl font-semibold tracking-[-0.05em] md:text-5xl">
                  A sharper entry point for the dashboard suite.
                </h2>
                <p className="max-w-2xl text-base leading-7 text-[var(--dashboard-text-soft)] md:text-lg">
                  This first foundation screen replaces the old portfolio landing with a product
                  shell, a consistent enterprise visual system and a connected analytics narrative.
                </p>
              </div>

              <div className="flex flex-col gap-3 xl:items-end">
                <div className="flex flex-wrap gap-2">
                  {defaultFilters.map((filter) => (
                    <span key={filter} className="dashboard-chip">
                      {filter}
                    </span>
                  ))}
                </div>
                <div className="dashboard-chip">
                  <Activity size={14} />
                  Updated for architecture phases 0-3
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2 text-sm text-[var(--dashboard-text-soft)]">
                <CalendarRange size={16} />
                Data is hardcoded intentionally for product design validation.
              </div>

              <div className="flex flex-wrap gap-2">
                {rangeTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveRange(tab)}
                    className="dashboard-chip transition hover:border-[rgba(104,165,255,0.28)] hover:text-[var(--dashboard-text)]"
                    data-active={activeRange === tab}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {snapshot.metrics.map((metric) => (
              <article key={metric.label} className="dashboard-surface p-5">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="dashboard-label mb-2">{metric.label}</p>
                    <div className="dashboard-stat-value">{metric.value}</div>
                  </div>
                  <span className="rounded-full border border-[rgba(145,176,255,0.1)] bg-[rgba(255,255,255,0.03)] p-3 text-[var(--dashboard-accent)]">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <p className={`text-sm font-medium ${toneClasses[metric.tone]}`}>{metric.delta} vs prior period</p>
              </article>
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(340px,0.9fr)]">
            <article className="dashboard-surface p-5 md:p-6">
              <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="dashboard-label mb-2">Business trajectory</p>
                  <h3 className="text-2xl font-semibold tracking-[-0.04em]">Revenue and margin remain aligned.</h3>
                </div>
                <p className="max-w-sm text-sm leading-6 text-[var(--dashboard-text-soft)]">
                  The first chart validates the new visual language and gives the suite a credible
                  analytics center of gravity.
                </p>
              </div>

              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={snapshot.trend} margin={{ top: 16, right: 8, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#68a5ff" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#68a5ff" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(145,176,255,0.08)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#8fa1c0', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 18,
                        border: '1px solid rgba(145,176,255,0.16)',
                        background: 'rgba(8,18,33,0.96)',
                        color: '#f3f7ff',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#68a5ff"
                      strokeWidth={2.5}
                      fill="url(#revenueGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="operatingMargin"
                      stroke="#39d0c7"
                      strokeWidth={2.2}
                      fillOpacity={0}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="dashboard-surface flex flex-col p-5 md:p-6">
              <div className="mb-5">
                <p className="dashboard-label mb-2">Key focus</p>
                <h3 className="text-2xl font-semibold tracking-[-0.04em]">Signals worth executive attention.</h3>
              </div>

              <div className="space-y-3">
                {snapshot.insights.map((insight) => (
                  <div
                    key={insight.title}
                    className="rounded-[18px] border border-[rgba(145,176,255,0.1)] bg-[rgba(255,255,255,0.025)] p-4"
                  >
                    <div className="mb-2 flex items-start justify-between gap-4">
                      <p className="font-medium leading-6 text-[var(--dashboard-text)]">{insight.title}</p>
                      <ShieldAlert size={16} className={toneClasses[insight.tone]} />
                    </div>
                    <p className="text-sm leading-6 text-[var(--dashboard-text-soft)]">{insight.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="grid gap-4 xl:grid-cols-[minmax(320px,0.9fr)_minmax(0,1.1fr)]">
            <article className="dashboard-surface p-5 md:p-6">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="dashboard-label mb-2">Regional mix</p>
                  <h3 className="text-2xl font-semibold tracking-[-0.04em]">Revenue and pipeline by region.</h3>
                </div>
                <BarChart3 size={18} className="text-[var(--dashboard-accent)]" />
              </div>

              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={snapshot.regions} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(145,176,255,0.08)" vertical={false} />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#8fa1c0', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 18,
                        border: '1px solid rgba(145,176,255,0.16)',
                        background: 'rgba(8,18,33,0.96)',
                        color: '#f3f7ff',
                      }}
                    />
                    <Bar dataKey="revenue" fill="#68a5ff" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="pipeline" fill="#39d0c7" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="dashboard-surface p-5 md:p-6">
              <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="dashboard-label mb-2">Account snapshot</p>
                  <h3 className="text-2xl font-semibold tracking-[-0.04em]">Compact executive table care.</h3>
                </div>
                <p className="max-w-sm text-sm leading-6 text-[var(--dashboard-text-soft)]">
                  Tables and ranked lists should feel as deliberate as charts from day one.
                </p>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-[rgba(145,176,255,0.1)]">
                <table className="min-w-full border-collapse">
                  <thead className="bg-[rgba(255,255,255,0.03)]">
                    <tr className="text-left">
                      {['Account', 'Segment', 'Health', 'Revenue'].map((heading) => (
                        <th
                          key={heading}
                          className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dashboard-text-muted)]"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {accountRows.map((row) => (
                      <tr
                        key={row.name}
                        className="border-t border-[rgba(145,176,255,0.08)] bg-[rgba(255,255,255,0.02)]"
                      >
                        <td className="px-4 py-4 text-sm font-medium text-[var(--dashboard-text)]">{row.name}</td>
                        <td className="px-4 py-4 text-sm text-[var(--dashboard-text-soft)]">{row.segment}</td>
                        <td className={`px-4 py-4 text-sm font-medium ${healthClasses[row.health]}`}>{row.health}</td>
                        <td className="px-4 py-4 text-sm text-[var(--dashboard-text)]">{row.revenue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
