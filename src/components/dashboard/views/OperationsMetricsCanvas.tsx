import { Activity, Gauge, Siren, Waypoints } from 'lucide-react';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';
import EChart from '@/components/dashboard/charts/EChart';

interface OperationsMetricsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

export default function OperationsMetricsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: OperationsMetricsCanvasProps) {
  const incidentRows = [
    { severity: 'CRITICA', code: 'OPS-231', detail: 'Sobrecarga en nodo central, requiere intervencion inmediata.', time: 'Hace 38 min', tone: '#ef4444' },
    { severity: 'ALTA', code: 'OPS-112', detail: 'Backlog por encima del umbral en soporte nivel 1.', time: 'Hace 1 h', tone: '#f59e0b' },
    { severity: 'MEDIA', code: 'OPS-084', detail: 'Mantenimiento preventivo pendiente para turno nocturno.', time: 'Hace 2 h', tone: '#3b82f6' },
    { severity: 'BAJA', code: 'OPS-017', detail: 'Tiempos de espera normales con capacidad disponible.', time: 'Hace 5 h', tone: '#10b981' },
  ];

  const gaugeOption = {
    backgroundColor: 'transparent',
    animation: false,
    series: [
      {
        type: 'gauge',
        startAngle: 210,
        endAngle: -30,
        min: 0,
        max: 100,
        splitNumber: 5,
        radius: '96%',
        progress: { show: true, width: 18, roundCap: true },
        axisLine: { lineStyle: { width: 18, color: [[1, 'rgba(148,163,184,0.18)']] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { color: '#91a0b8', distance: 24 },
        pointer: { show: false },
        anchor: { show: false },
        title: { offsetCenter: [0, '34%'], color: '#91a0b8', fontSize: 13 },
        detail: { valueAnimation: false, offsetCenter: [0, '6%'], color: '#253245', fontSize: 34, fontWeight: 700 },
        data: [{ value: snapshot.metrics[0]?.value ?? 0, name: 'Cumplimiento SLA' }],
        itemStyle: { color: '#22c55e' },
      },
    ],
  };

  const heatmapOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      position: 'top',
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#253245' },
    },
    grid: { left: 76, right: 12, top: 18, bottom: 30 },
    xAxis: {
      type: 'category',
      data: ['00h', '04h', '08h', '12h', '16h', '20h'],
      splitArea: { show: true },
      axisLabel: { color: '#91a0b8' },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.16)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      data: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
      splitArea: { show: true },
      axisLabel: { color: '#91a0b8' },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.16)' } },
      axisTick: { show: false },
    },
    visualMap: {
      min: 0,
      max: 24,
      calculable: false,
      orient: 'horizontal',
      left: 'center',
      bottom: 0,
      textStyle: { color: '#91a0b8' },
      inRange: {
        color: ['#dbeafe', '#93c5fd', '#22c55e', '#f59e0b', '#ef4444'],
      },
    },
    series: [
      {
        type: 'heatmap',
        label: { show: true, color: '#ffffff', fontWeight: 700 },
        data: [
          [0, 0, 4], [1, 0, 6], [2, 0, 14], [3, 0, 18], [4, 0, 12], [5, 0, 8],
          [0, 1, 3], [1, 1, 4], [2, 1, 12], [3, 1, 16], [4, 1, 14], [5, 1, 9],
          [0, 2, 2], [1, 2, 5], [2, 2, 9], [3, 2, 14], [4, 2, 18], [5, 2, 10],
          [0, 3, 4], [1, 3, 7], [2, 3, 11], [3, 3, 17], [4, 3, 21], [5, 3, 11],
          [0, 4, 6], [1, 4, 9], [2, 4, 14], [3, 4, 22], [4, 4, 24], [5, 4, 13],
          [0, 5, 3], [1, 5, 5], [2, 5, 8], [3, 5, 10], [4, 5, 9], [5, 5, 6],
          [0, 6, 2], [1, 6, 4], [2, 6, 7], [3, 6, 9], [4, 6, 8], [5, 6, 5],
        ],
      },
    ],
  };

  const roseOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#253245' },
    },
    legend: {
      bottom: 0,
      textStyle: { color: '#91a0b8' },
    },
    series: [
      {
        type: 'pie',
        radius: ['24%', '82%'],
        center: ['50%', '44%'],
        roseType: 'area',
        itemStyle: { borderColor: '#ffffff', borderWidth: 3 },
        label: { color: '#253245' },
        data: snapshot.categories.map((item) => ({
          name: item.label,
          value: item.value,
          itemStyle: { color: item.fill },
        })),
      },
    ],
  };

  const graphOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#253245' },
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        roam: false,
        draggable: false,
        label: { show: true, color: '#253245', fontWeight: 600 },
        edgeSymbol: ['none', 'arrow'],
        force: {
          repulsion: 240,
          edgeLength: [90, 140],
        },
        lineStyle: {
          color: 'rgba(59,130,246,0.35)',
          width: 2,
        },
        data: [
          { name: 'Centro', value: 40, symbolSize: 64, itemStyle: { color: '#1d4ed8' } },
          { name: 'Soporte L1', value: 24, symbolSize: 42, itemStyle: { color: '#22c55e' } },
          { name: 'Soporte L2', value: 18, symbolSize: 36, itemStyle: { color: '#8b5cf6' } },
          { name: 'Campo', value: 14, symbolSize: 34, itemStyle: { color: '#f59e0b' } },
          { name: 'Nocturno', value: 10, symbolSize: 30, itemStyle: { color: '#06b6d4' } },
          { name: 'Rutas', value: 16, symbolSize: 34, itemStyle: { color: '#ef4444' } },
        ],
        links: [
          { source: 'Centro', target: 'Soporte L1' },
          { source: 'Centro', target: 'Soporte L2' },
          { source: 'Centro', target: 'Campo' },
          { source: 'Centro', target: 'Nocturno' },
          { source: 'Campo', target: 'Rutas' },
          { source: 'Soporte L2', target: 'Rutas' },
        ],
      },
    ],
  };

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#eff6ff_0%,#f8fafc_52%,#eef2ff_100%)] px-5 py-5 md:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(59,130,246,0.14)] bg-[rgba(59,130,246,0.08)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563eb]">
                <Activity size={14} />
                Command Center
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[var(--dashboard-text)]">
                {snapshot.title}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--dashboard-text-soft)]">
                Una vista de war room mas limpia para light mode, con matrices horarias, red operativa y gauge de SLA.
              </p>
            </div>
            <span className="rounded-full bg-[rgba(59,130,246,0.08)] px-3 py-1.5 text-xs font-semibold text-[#2563eb]">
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
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(59,130,246,0.08)] text-[#2563eb]">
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

      <section className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              SLA
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Gauge de cumplimiento
            </h3>
          </div>
          <EChart option={gaugeOption} height={320} />
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Presion operativa
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Heatmap de incidentes por hora
            </h3>
          </div>
          <EChart option={heatmapOption} height={320} />
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Severidad
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Rose pie de prioridades
            </h3>
          </div>
          <EChart option={roseOption} height={320} />
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_360px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Red operativa
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Relacion entre equipos y rutas
              </h3>
            </div>
            <Waypoints size={18} className="text-[#2563eb]" />
          </div>
          <EChart option={graphOption} height={360} />
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Incidentes activos
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Cola de alertas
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
    </div>
  );
}
