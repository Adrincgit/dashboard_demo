import { Megaphone, Radar, Sparkles, Target, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import {
  formatCompactCurrency,
  formatMetricValue,
} from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';

interface MarketingAnalyticsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

interface CampaignRow {
  name: string;
  owner: string;
  spend: number;
  revenue: number;
  roas: number;
  status: string;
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

function buildCampaignRows(snapshot: DashboardSnapshot): CampaignRow[] {
  return snapshot.performers.map((performer, index) => {
    const spend = Math.round(performer.amount / (3.8 - index * 0.28));
    const revenue = performer.amount;
    return {
      name: performer.name,
      owner: ['Andrea Ruiz', 'Pablo Ramos', 'Sara Noel', 'Mia Costa', 'Luis Vega'][index] ?? 'Team',
      spend,
      revenue,
      roas: Math.round((revenue / spend) * 10) / 10,
      status: index < 2 ? 'Scaling' : index === 2 ? 'Stable' : 'Watching',
    };
  });
}

export default function MarketingAnalyticsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: MarketingAnalyticsCanvasProps) {
  const campaignRows = buildCampaignRows(snapshot);
  const funnelData = snapshot.funnel.map((item, index) => ({
    ...item,
    dropOff:
      index === 0
        ? 0
        : Math.max(
            0,
            Math.round(((snapshot.funnel[index - 1]?.value - item.value) / snapshot.funnel[index - 1]?.value) * 100),
          ),
  }));
  const channelBars = snapshot.categories.map((item, index) => ({
    label: item.label,
    spend: Math.round((snapshot.metrics[0]?.value ?? 0) * (item.value / 100)),
    revenue: Math.round(campaignRows[index]?.revenue ?? (snapshot.metrics[0]?.value ?? 0) * 1.7),
    fill: item.fill,
  }));
  const heatmapRows = [
    { label: 'North America', values: [92, 74, 61, 58] },
    { label: 'LATAM', values: [64, 71, 46, 39] },
    { label: 'Europe', values: [58, 63, 44, 34] },
    { label: 'SMB', values: [74, 69, 53, 42] },
  ].map((row, rowIndex) => ({
    ...row,
    values: row.values.map((value, columnIndex) =>
      Math.min(98, Math.max(18, Math.round(value * (filters.range === '90D' ? 1.06 : 1) * (1 + rowIndex * 0.02 + columnIndex * 0.01)))),
    ),
  }));

  return (
    <div className="w-full space-y-4">
      <section className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <article className="dashboard-surface overflow-hidden">
          <div className="bg-[linear-gradient(160deg,#1f1647_0%,#5b21b6_56%,#7c3aed_100%)] p-5 text-white md:p-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72">
              <Sparkles size={14} />
              Acquisition lab
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.05em]">{snapshot.title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/80">{snapshot.subtitle}</p>

            <div className="mt-6 space-y-3">
              {snapshot.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                        {metric.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
                        {formatMetricValue(metric.value, metric.format)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        metric.delta >= 0 ? 'bg-emerald-400/12 text-emerald-100' : 'bg-rose-400/12 text-rose-100'
                      }`}
                    >
                      {metric.delta > 0 ? '+' : ''}
                      {metric.delta}%
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-white/68">{metric.note}</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/12">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#c084fc_0%,#f472b6_52%,#f59e0b_100%)]"
                      style={{ width: `${Math.min(100, 58 + index * 10)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="dashboard-surface overflow-hidden">
          <div className="border-b border-[var(--dashboard-border)] px-5 py-5 md:px-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  Channel command
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                  Attributed revenue vs media spend
                </h3>
                <p className="mt-2 max-w-3xl text-sm text-[var(--dashboard-text-soft)]">
                  Esta vista gira alrededor de eficiencia por canal, saturacion creativa y retorno real del mix.
                </p>
              </div>
              <span className="rounded-full bg-[rgba(124,58,237,0.08)] px-3 py-1.5 text-xs font-semibold text-[#7c3aed]">
                {snapshot.accentLabel}
              </span>
            </div>
          </div>

          <div className="px-5 py-4 md:px-6">
            <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
          </div>

          <div className="h-[360px] px-5 pb-5 md:px-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={channelBars} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="marketing-revenue-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <YAxis axisLine={false} tickLine={false} tick={chartTick} width={56} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Bar dataKey="spend" radius={[10, 10, 0, 0]} fill="#f59e0b" barSize={26} isAnimationActive={false} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  fill="url(#marketing-revenue-fill)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Funnel lens
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Acquisition drop-off by stage
              </h3>
            </div>
            <Target size={18} className="text-[#7c3aed]" />
          </div>

          <div className="space-y-3">
            {funnelData.map((item, index) => (
              <div
                key={item.stage}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--dashboard-text)]">{item.stage}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                      {index === 0 ? 'Top of funnel volume' : `Drop-off ${item.dropOff}% from previous stage`}
                    </p>
                  </div>
                  <span className="text-lg font-semibold text-[var(--dashboard-text)]">
                    {new Intl.NumberFormat('en-US').format(item.value)}
                  </span>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[var(--dashboard-surface)]">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#7c3aed_0%,#ec4899_54%,#f59e0b_100%)]"
                    style={{ width: `${Math.min(100, Math.round((item.value / funnelData[0].value) * 100))}%` }}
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
                Mix matrix
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Channel quality heatmap
              </h3>
            </div>
            <Radar size={18} className="text-[#ec4899]" />
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-[130px_repeat(4,minmax(0,1fr))] gap-2">
              <span />
              {['Search', 'Social', 'Email', 'Partners'].map((channel) => (
                <span
                  key={channel}
                  className="rounded-xl px-2 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[var(--dashboard-text-muted)]"
                >
                  {channel}
                </span>
              ))}
            </div>

            {heatmapRows.map((row) => (
              <div key={row.label} className="grid grid-cols-[130px_repeat(4,minmax(0,1fr))] gap-2">
                <div className="flex items-center text-sm font-medium text-[var(--dashboard-text)]">{row.label}</div>
                {row.values.map((value, index) => (
                  <div
                    key={`${row.label}-${index}`}
                    className="rounded-2xl border border-[rgba(124,58,237,0.08)] px-3 py-4 text-center"
                    style={{
                      background: `linear-gradient(135deg, rgba(124, 58, 237, ${0.16 + value / 220}), rgba(236, 72, 153, ${0.12 + value / 260}))`,
                    }}
                  >
                    <p className="text-xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                      {value}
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

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_320px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Campaign board
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Performance table by campaign motion
              </h3>
            </div>
            <Megaphone size={18} className="text-[#7c3aed]" />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  <th className="px-3">Campaign</th>
                  <th className="px-3">Owner</th>
                  <th className="px-3">Spend</th>
                  <th className="px-3">Revenue</th>
                  <th className="px-3">ROAS</th>
                  <th className="px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {campaignRows.map((row) => (
                  <tr key={row.name} className="bg-[var(--dashboard-surface-soft)] text-sm">
                    <td className="rounded-l-2xl px-3 py-4 font-semibold text-[var(--dashboard-text)]">{row.name}</td>
                    <td className="px-3 py-4 text-[var(--dashboard-text-soft)]">{row.owner}</td>
                    <td className="px-3 py-4 font-medium text-[var(--dashboard-text)]">{formatCompactCurrency(row.spend)}</td>
                    <td className="px-3 py-4 font-medium text-[var(--dashboard-text)]">{formatCompactCurrency(row.revenue)}</td>
                    <td className="px-3 py-4 font-semibold text-[#7c3aed]">{row.roas}x</td>
                    <td className="rounded-r-2xl px-3 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          row.status === 'Scaling'
                            ? 'bg-emerald-500/10 text-emerald-600'
                            : row.status === 'Stable'
                              ? 'bg-sky-500/10 text-sky-600'
                              : 'bg-amber-500/10 text-amber-600'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Return split
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Share of attributed demand
              </h3>
            </div>
            <TrendingUp size={18} className="text-[#f59e0b]" />
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={snapshot.categories}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={58}
                  outerRadius={94}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {snapshot.categories.map((item) => (
                    <Cell key={item.label} fill={item.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipContentStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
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
