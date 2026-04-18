import { Activity, AlertTriangle, Gauge, Siren, Waypoints } from 'lucide-react';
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
  YAxis,
} from 'recharts';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';

interface OperationsMetricsCanvasProps {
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

export default function OperationsMetricsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: OperationsMetricsCanvasProps) {
  const fleetSegments = [
    { label: 'Operativo', value: 60, fill: '#10b981' },
    { label: 'Mantenimiento', value: 12, fill: '#f59e0b' },
    { label: 'Detenido', value: 12, fill: '#64748b' },
    { label: 'Alerta', value: 16, fill: '#ef4444' },
  ];

  const incidentRows = [
    { severity: 'CRITICA', code: 'OPS-231', detail: 'Sobrecarga en nodo central, requiere intervencion inmediata.', time: 'Hace 38 min', tone: '#ef4444' },
    { severity: 'ALTA', code: 'OPS-112', detail: 'Backlog por encima del umbral en soporte nivel 1.', time: 'Hace 1 h', tone: '#f59e0b' },
    { severity: 'MEDIA', code: 'OPS-084', detail: 'Mantenimiento preventivo pendiente para turno nocturno.', time: 'Hace 2 h', tone: '#3b82f6' },
    { severity: 'BAJA', code: 'OPS-017', detail: 'Tiempos de espera normales con capacidad disponible.', time: 'Hace 5 h', tone: '#10b981' },
  ];

  const capacityRows = [
    { label: 'Rutas activas', value: '7 en curso', icon: Waypoints, tone: '#3b82f6' },
    { label: 'Equipos en servicio', value: '10 operando', icon: Gauge, tone: '#10b981' },
    { label: 'Incidencias hoy', value: '4 reportadas', icon: AlertTriangle, tone: '#f59e0b' },
  ];

  const regionBars = snapshot.performers.map((item) => ({
    label: item.name,
    value: item.amount,
    fill: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'][0],
  }));

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#0f172a_0%,#172554_52%,#1d4ed8_100%)] px-5 py-5 text-white md:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72">
                <Activity size={14} />
                Command center
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.05em]">{snapshot.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/80">
                Aqui la gramatica visual cambia a un centro de mando: barras de estado, alertas, capacidad y operacion en tiempo casi real.
              </p>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/84">
              {snapshot.accentLabel}
            </span>
          </div>
        </div>

        <div className="px-5 py-4 md:px-6">
          <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {snapshot.metrics.map((metric, index) => (
          <article key={metric.label} className="dashboard-surface p-5">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--dashboard-surface-soft)] text-[#1d4ed8]">
                {index === 0 ? <Gauge size={20} /> : index === 1 ? <Siren size={20} /> : index === 2 ? <Waypoints size={20} /> : <Activity size={20} />}
              </span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${metric.delta <= 0 ? 'text-[var(--dashboard-positive)]' : 'text-[var(--dashboard-warning)]'}`}>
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
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.18fr)_320px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Operational status
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                System health and load distribution
              </h3>
            </div>
            <span className="rounded-full bg-[rgba(29,78,216,0.08)] px-3 py-1.5 text-xs font-semibold text-[#1d4ed8]">
              60% operativa
            </span>
          </div>

          <div className="rounded-[24px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-[var(--dashboard-text)]">Salud de la operacion</p>
              <p className="text-sm text-[var(--dashboard-text-soft)]">Distribucion por estado actual</p>
            </div>
            <div className="flex h-4 overflow-hidden rounded-full bg-[var(--dashboard-surface)]">
              {fleetSegments.map((item) => (
                <div key={item.label} style={{ width: `${item.value}%`, backgroundColor: item.fill }} />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              {fleetSegments.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-[var(--dashboard-text-soft)]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                  {item.label} ({item.value}%)
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {capacityRows.map((item) => (
              <div key={item.label} className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface)] px-4 py-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${item.tone}14`, color: item.tone }}
                  >
                    <item.icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm text-[var(--dashboard-text-soft)]">{item.label}</p>
                    <p className="mt-1 text-lg font-semibold text-[var(--dashboard-text)]">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Active alerts
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Incident queue
              </h3>
            </div>
            <Siren size={18} className="text-[#ef4444]" />
          </div>

          <div className="space-y-3">
            {incidentRows.map((item) => (
              <div key={item.code} className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
                        style={{ backgroundColor: `${item.tone}14`, color: item.tone }}
                      >
                        {item.severity}
                      </span>
                      <span className="text-xs text-[var(--dashboard-text-muted)]">{item.code}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-6 text-[var(--dashboard-text)]">{item.detail}</p>
                  </div>
                  <span className="text-xs text-[var(--dashboard-text-muted)]">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                SLA trajectory
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Compliance over time
              </h3>
            </div>
            <Gauge size={18} className="text-[#1d4ed8]" />
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.trend} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="operations-sla-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <YAxis axisLine={false} tickLine={false} tick={chartTick} width={56} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Area type="monotone" dataKey="target" stroke="#93c5fd" strokeWidth={2} fillOpacity={0} isAnimationActive={false} />
                <Area type="monotone" dataKey="revenue" stroke="#1d4ed8" strokeWidth={3} fill="url(#operations-sla-fill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Severity mix
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Incidents by priority and region
              </h3>
            </div>
            <AlertTriangle size={18} className="text-[#f59e0b]" />
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionBars} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                  <YAxis axisLine={false} tickLine={false} tick={chartTick} width={52} />
                  <Tooltip contentStyle={tooltipContentStyle} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} isAnimationActive={false}>
                    {snapshot.performers.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'][index] ?? '#3b82f6'}
                      />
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
                    innerRadius={48}
                    outerRadius={84}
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
          </div>
        </article>
      </section>
    </div>
  );
}
