import { AlertTriangle, Boxes, MapPinned, Package2, Truck } from 'lucide-react';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';
import EChart from '@/components/dashboard/charts/EChart';

interface InventoryMetricsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const lightAxis = '#64748b';
const lightGrid = 'rgba(148, 163, 184, 0.16)';

function buildScatterData(snapshot: DashboardSnapshot) {
  return snapshot.categories.map((item, index) => [
    item.label,
    38 + index * 8,
    52 + (snapshot.categories.length - index) * 5,
    60 + item.value * 2.4,
  ]);
}

export default function InventoryMetricsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: InventoryMetricsCanvasProps) {
  const alerts = [
    { label: 'Stock bajo en Almacen Norte', detail: 'SKU de alta rotacion con cobertura menor a 3 dias.', tone: '#f59e0b' },
    { label: 'Transferencia pendiente Centro > Sur', detail: 'Movimiento retenido por capacidad de picking.', tone: '#3b82f6' },
    { label: 'Desviacion en conteo ciclico', detail: 'Tienda Principal requiere validacion manual.', tone: '#ef4444' },
  ];

  const warehouseCards = [
    { label: 'Hub Central', value: 561, tone: '#3056d6' },
    { label: 'Nodo Norte', value: 349, tone: '#1dbf85' },
    { label: 'Nodo Sur', value: 224, tone: '#f59e0b' },
    { label: 'Frente Retail', value: 113, tone: '#7c5cff' },
  ];

  const sankeyOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#0f172a' },
    },
    series: [
      {
        type: 'sankey',
        left: 10,
        right: 10,
        top: 12,
        bottom: 12,
        emphasis: { focus: 'adjacency' },
        lineStyle: { color: 'gradient', curveness: 0.5, opacity: 0.38 },
        label: { color: '#0f172a', fontWeight: 600 },
        data: [
          { name: 'Recepcion' },
          { name: 'Almacen Central' },
          { name: 'Almacen Norte' },
          { name: 'Picking' },
          { name: 'Reservado' },
          { name: 'Despacho' },
          { name: 'Tienda Principal' },
        ],
        links: [
          { source: 'Recepcion', target: 'Almacen Central', value: snapshot.funnel[0]?.value ?? 0 },
          { source: 'Almacen Central', target: 'Almacen Norte', value: snapshot.funnel[1]?.value ?? 0 },
          { source: 'Almacen Central', target: 'Picking', value: snapshot.funnel[2]?.value ?? 0 },
          { source: 'Picking', target: 'Reservado', value: snapshot.funnel[3]?.value ?? 0 },
          { source: 'Reservado', target: 'Despacho', value: snapshot.funnel[4]?.value ?? 0 },
          { source: 'Despacho', target: 'Tienda Principal', value: Math.round((snapshot.funnel[4]?.value ?? 0) * 0.62) },
        ],
      },
    ],
  };

  const treemapOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      formatter: '{b}: {c}%',
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#0f172a' },
    },
    series: [
      {
        type: 'treemap',
        roam: false,
        breadcrumb: { show: false },
        nodeClick: false,
        label: { color: '#ffffff', fontWeight: 700 },
        upperLabel: { show: false },
        itemStyle: {
          borderColor: '#f8fafc',
          borderWidth: 4,
          gapWidth: 4,
        },
        data: snapshot.categories.map((item) => ({
          name: item.label,
          value: item.value,
          itemStyle: { color: item.fill },
        })),
      },
    ],
  };

  const scatterOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#0f172a' },
      formatter: (params: { data: [string, number, number, number] }) =>
        `${params.data[0]}<br/>Rotacion: ${params.data[1]}<br/>Cobertura: ${params.data[2]}<br/>Volumen: ${Math.round(params.data[3])}`,
    },
    grid: { left: 34, right: 12, top: 18, bottom: 28 },
    xAxis: {
      type: 'value',
      name: 'Rotacion',
      nameTextStyle: { color: lightAxis },
      axisLine: { lineStyle: { color: lightGrid } },
      axisLabel: { color: lightAxis },
      splitLine: { lineStyle: { color: lightGrid } },
    },
    yAxis: {
      type: 'value',
      name: 'Cobertura',
      nameTextStyle: { color: lightAxis },
      axisLine: { lineStyle: { color: lightGrid } },
      axisLabel: { color: lightAxis },
      splitLine: { lineStyle: { color: lightGrid } },
    },
    series: [
      {
        type: 'scatter',
        data: buildScatterData(snapshot),
        symbolSize: (value: number[]) => Math.max(18, value[3] / 3),
        itemStyle: {
          color: {
            type: 'radial',
            x: 0.4,
            y: 0.3,
            r: 1,
            colorStops: [
              { offset: 0, color: '#60a5fa' },
              { offset: 1, color: '#1d4ed8' },
            ],
          },
          opacity: 0.82,
        },
        label: {
          show: true,
          formatter: (params: { data: [string] }) => params.data[0],
          color: '#0f172a',
          fontWeight: 600,
          position: 'top',
        },
      },
    ],
  };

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
                Vista más operacional para leer flujo de inventario, peso por categoría y riesgo de cobertura.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                { icon: Boxes, label: 'SKU activos', value: formatMetricValue(snapshot.metrics[0]?.value ?? 0, 'number') },
                { icon: Truck, label: 'Movimientos diarios', value: formatMetricValue(snapshot.metrics[3]?.value ?? 0, 'number') },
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
          const icons = [Package2, Boxes, AlertTriangle, Truck];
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

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.32fr)_320px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Flujo logístico
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Sankey del inventario
            </h3>
          </div>
          <EChart option={sankeyOption} height={330} />
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Alertas
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Excepciones activas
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
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${alert.tone}14`, color: alert.tone }}
                  >
                    <AlertTriangle size={16} />
                  </span>
                  <div>
                    <p className="font-medium text-[var(--dashboard-text)]">{alert.label}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{alert.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Nodos logísticos
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Huella por almacén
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

        <article className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="dashboard-surface p-5 md:p-6">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Composición
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Treemap por categoría
              </h3>
            </div>
            <EChart option={treemapOption} height={320} />
          </div>

          <div className="dashboard-surface p-5 md:p-6">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Riesgo de cobertura
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Scatter de rotación
              </h3>
            </div>
            <EChart option={scatterOption} height={320} />
          </div>
        </article>
      </section>
    </div>
  );
}
