import { Activity, AlertTriangle, Boxes, MapPinned, Package2, Truck } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';

interface InventoryMetricsCanvasProps {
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

export default function InventoryMetricsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: InventoryMetricsCanvasProps) {
  const alerts = [
    { label: 'Low stock - Almacen Norte', tone: 'warning' },
    { label: 'Transfer pending - Centro a Sur', tone: 'info' },
    { label: 'Cycle count deviation - Tienda Principal', tone: 'danger' },
  ];

  const warehouseCards = [
    { label: 'Central Hub', value: 561, tone: '#3056d6' },
    { label: 'North Node', value: 349, tone: '#1dbf85' },
    { label: 'South Node', value: 224, tone: '#f59e0b' },
    { label: 'Retail Front', value: 113, tone: '#7c5cff' },
  ];

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#19274f_0%,#3056d6_52%,#4b6dff_100%)] px-5 py-5 text-white md:px-6">
          <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_340px]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">
                {snapshot.accentLabel}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em]">{snapshot.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/80">
                Vista operativa de inventario con foco en salud de stock, movimiento diario y friccion por nodo.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                { icon: Boxes, label: 'Active SKUs', value: formatMetricValue(snapshot.metrics[0]?.value ?? 0, 'number') },
                { icon: Truck, label: 'Daily moves', value: formatMetricValue(snapshot.metrics[3]?.value ?? 0, 'number') },
              ].map((item) => (
                <div key={item.label} className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/12">
                      <item.icon size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/62">{item.label}</p>
                      <p className="mt-1 text-2xl font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[var(--dashboard-surface)] px-5 py-4 md:px-6">
          <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {snapshot.metrics.map((metric, index) => {
          const icons = [Package2, Boxes, AlertTriangle, Activity];
          const Icon = icons[index] ?? Package2;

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

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_320px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Inventory curve
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Stock value progression
            </h3>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.trend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="inventory-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3056d6" stopOpacity={0.24} />
                    <stop offset="100%" stopColor="#3056d6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Area type="monotone" dataKey="revenue" stroke="#3056d6" strokeWidth={3} fill="url(#inventory-fill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Alert board
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Live exceptions
              </h3>
            </div>
            <AlertTriangle size={18} className="text-[var(--dashboard-warning)]" />
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.label}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-4 py-4"
              >
                <p className="font-medium text-[var(--dashboard-text)]">{alert.label}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Node status
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Warehouse footprint
            </h3>
          </div>

          <div className="grid gap-3">
            {warehouseCards.map((item) => (
              <div
                key={item.label}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl" style={{ backgroundColor: `${item.tone}16`, color: item.tone }}>
                      <MapPinned size={18} />
                    </span>
                    <span className="font-medium text-[var(--dashboard-text)]">{item.label}</span>
                  </div>
                  <span className="text-lg font-semibold text-[var(--dashboard-text)]">{item.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--dashboard-surface)]">
                  <div className="h-full rounded-full" style={{ width: `${Math.min(100, item.value / 6)}%`, backgroundColor: item.tone }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Category mix
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Top stock categories
              </h3>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={snapshot.categories} margin={{ top: 5, right: 0, left: -16, bottom: 0 }}>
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

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={snapshot.categories}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={60}
                    outerRadius={96}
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
          </div>
        </article>
      </section>
    </div>
  );
}
