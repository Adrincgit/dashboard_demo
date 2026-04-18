import { Area, Bar, ComposedChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Cell } from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatCompactCurrency } from '@/data/dashboard/dashboardSuite';

interface FinancialInsightsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange?: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

interface FinancialCanvasData {
  treasuryStats: Array<{ label: string; value: string; note: string }>;
  streams: Array<{ label: string; inflow: number; outflow: number; reserve: number }>;
  liquidityHealth: Array<{ label: string; value: number; tone: 'good' | 'watch' }>;
  categories: Array<{ label: string; value: number; fill: string; actual: number }>;
  ledger: Array<{ label: string; planned: number; actual: number; variance: number }>;
  runwayMonths: number;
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

function buildFinancialCanvasData(snapshot: DashboardSnapshot): FinancialCanvasData {
  const balance = snapshot.metrics[0]?.value ?? 0;
  const income = snapshot.metrics[1]?.value ?? 0;
  const margin = snapshot.metrics[2]?.value ?? 0;
  const burnRate = snapshot.metrics[3]?.value ?? 0;

  const streams = snapshot.trend.map((point, index) => ({
    label: point.label,
    inflow: Math.round(point.revenue * 8.8),
    outflow: Math.round(point.target * 6.4 + index * 42),
    reserve: Math.round(point.revenue * 2.6 + balance / 32000 + index * 18),
  }));

  const categories = snapshot.categories.map((category, index) => ({
    ...category,
    actual: Math.round((income * 0.1 + category.value * 4200) * (1 + index * 0.04)),
  }));

  const treasuryStats = [
    {
      label: 'Cash position',
      value: formatCompactCurrency(balance),
      note: 'Posicion consolidada disponible',
    },
    {
      label: 'Net margin',
      value: `${Math.round(margin * 10) / 10}%`,
      note: 'Margen operativo actual',
    },
    {
      label: 'Monthly burn',
      value: formatCompactCurrency(burnRate),
      note: 'Consumo neto mensual',
    },
  ];

  const liquidityHealth = [
    { label: 'Liquidity', value: Math.min(96, Math.round(balance / 36000)), tone: 'good' as const },
    { label: 'Budget control', value: Math.min(94, Math.round(74 + margin / 2.2)), tone: 'good' as const },
    { label: 'Expense drift', value: Math.min(88, Math.round(52 + burnRate / 9000)), tone: 'watch' as const },
  ];

  const ledger = [
    { label: 'Payroll', planned: 146000, actual: 151000, variance: 5000 },
    { label: 'Platform & infra', planned: 82000, actual: 76800, variance: -5200 },
    { label: 'Growth programs', planned: 96000, actual: 102400, variance: 6400 },
    { label: 'Operations', planned: 74000, actual: 71300, variance: -2700 },
  ];

  return {
    treasuryStats,
    streams,
    liquidityHealth,
    categories,
    ledger,
    runwayMonths: Math.max(7, Math.round(balance / Math.max(1, burnRate))),
  };
}

export default function FinancialInsightsCanvas({
  snapshot,
}: FinancialInsightsCanvasProps) {
  const financialCanvas = buildFinancialCanvasData(snapshot);

  return (
    <div className="w-full space-y-4">
      <section className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Treasury room
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
              {snapshot.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--dashboard-text-soft)]">
              Vista de tesoreria y control financiero con foco en liquidez, disciplina de gasto y runway.
            </p>
          </div>

          <div className="space-y-3">
            {financialCanvas.treasuryStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--dashboard-text-muted)]">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{item.note}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-surface overflow-hidden">
          <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#0b6b5b_0%,#0d8d68_52%,#0d554d_100%)] px-5 py-5 text-white md:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  {snapshot.accentLabel}
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.05em]">Cash flow theatre</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                  Centro visual del dashboard con entradas, salidas y reserva operativa en la misma lectura.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/68">Runway</p>
                <p className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {financialCanvas.runwayMonths} mo
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 py-5 md:px-6">
            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={financialCanvas.streams} margin={{ top: 10, right: 6, left: -8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="finance-reserve-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                  <YAxis axisLine={false} tickLine={false} tick={chartTick} width={54} />
                  <Tooltip contentStyle={tooltipContentStyle} />
                  <Bar dataKey="inflow" fill="#10b981" radius={[10, 10, 0, 0]} barSize={24} isAnimationActive={false} />
                  <Bar dataKey="outflow" fill="#f59e0b" radius={[10, 10, 0, 0]} barSize={24} isAnimationActive={false} />
                  <Area
                    type="monotone"
                    dataKey="reserve"
                    stroke="#0d8d68"
                    strokeWidth={3}
                    fill="url(#finance-reserve-fill)"
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Health stack
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Liquidity and budget control
            </h3>
          </div>

          <div className="space-y-4">
            {financialCanvas.liquidityHealth.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--dashboard-text)]">{item.label}</span>
                  <span className={`font-semibold ${item.tone === 'good' ? 'text-[var(--dashboard-positive)]' : 'text-[var(--dashboard-warning)]'}`}>
                    {item.value}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--dashboard-surface-soft)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.value}%`,
                      background:
                        item.tone === 'good'
                          ? 'linear-gradient(90deg,#0d8d68 0%,#34d399 100%)'
                          : 'linear-gradient(90deg,#f59e0b 0%,#fbbf24 100%)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--dashboard-text-muted)]">
              Snapshot
            </p>
            <p className="mt-2 text-lg font-semibold text-[var(--dashboard-text)]">
              Expense drift remains contained, but growth programs are above plan.
            </p>
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Spend mix
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Allocation by category
            </h3>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="space-y-4">
              {financialCanvas.categories.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-[var(--dashboard-text)]">{item.label}</span>
                    <span className="font-semibold text-[var(--dashboard-text)]">
                      {formatCompactCurrency(item.actual)}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[var(--dashboard-surface-soft)]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${Math.min(100, item.value)}%`, backgroundColor: item.fill }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={financialCanvas.categories}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={60}
                    outerRadius={96}
                    paddingAngle={2}
                    isAnimationActive={false}
                  >
                    {financialCanvas.categories.map((entry) => (
                      <Cell key={entry.label} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipContentStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Budget ledger
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Planned vs actual
            </h3>
          </div>

          <div className="space-y-3">
            {financialCanvas.ledger.map((row) => (
              <div
                key={row.label}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--dashboard-text)]">{row.label}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                      Planned {formatCompactCurrency(row.planned)} | Actual {formatCompactCurrency(row.actual)}
                    </p>
                  </div>
                  <span className={`text-sm font-semibold ${row.variance <= 0 ? 'text-[var(--dashboard-positive)]' : 'text-[var(--dashboard-warning)]'}`}>
                    {row.variance > 0 ? '+' : ''}
                    {formatCompactCurrency(row.variance)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
