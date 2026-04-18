import { useEffect, useState } from 'react';
import { Megaphone, Sparkles, Target, TrendingUp } from 'lucide-react';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import {
  formatCompactCurrency,
  formatMetricValue,
} from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';
import EChart from '@/components/dashboard/charts/EChart';

interface MarketingAnalyticsCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

type DashboardTheme = 'light' | 'dark';

function readDashboardTheme(): DashboardTheme {
  if (typeof document === 'undefined') {
    return 'light';
  }

  return document.documentElement.getAttribute('data-dashboard-theme') === 'dark'
    ? 'dark'
    : 'light';
}

function buildCampaignRows(snapshot: DashboardSnapshot) {
  return snapshot.performers.map((performer, index) => {
    const spend = Math.round(performer.amount / (4.1 - index * 0.32));
    const revenue = performer.amount;

    return {
      name: performer.name,
      owner:
        ['Andrea Ruiz', 'Pablo Ramos', 'Sara Noel', 'Mia Costa', 'Luis Vega'][index] ??
        'Equipo',
      spend,
      revenue,
      roas: Math.round((revenue / spend) * 10) / 10,
      status: index < 2 ? 'Escalando' : index === 2 ? 'Estable' : 'Vigilando',
    };
  });
}

function buildHeatmapSeries() {
  const channels = ['Busqueda', 'Social', 'Email', 'Partners', 'Organico'];
  const rows = ['Desktop', 'Mobile', 'Tablet'];
  const raw = [
    [92, 76, 54, 43, 39],
    [84, 91, 62, 48, 41],
    [36, 42, 28, 18, 12],
  ];

  return {
    channels,
    rows,
    data: raw.flatMap((line, rowIndex) =>
      line.map((value, columnIndex) => [columnIndex, rowIndex, value]),
    ),
  };
}

function buildFunnelSankey(snapshot: DashboardSnapshot) {
  const [impresiones, clicks, visitas, trials] = snapshot.funnel;

  return {
    nodes: [
      { name: 'Impresiones' },
      { name: 'Clicks' },
      { name: 'Visitas' },
      { name: 'Trials' },
      { name: 'Pago' },
      { name: 'Busqueda' },
      { name: 'Social' },
      { name: 'Email' },
    ],
    links: [
      { source: 'Impresiones', target: 'Clicks', value: impresiones?.value ?? 0 },
      { source: 'Clicks', target: 'Visitas', value: clicks?.value ?? 0 },
      { source: 'Visitas', target: 'Trials', value: visitas?.value ?? 0 },
      { source: 'Trials', target: 'Pago', value: trials?.value ?? 0 },
      {
        source: 'Busqueda',
        target: 'Clicks',
        value: Math.round((clicks?.value ?? 0) * 0.44),
      },
      {
        source: 'Social',
        target: 'Clicks',
        value: Math.round((clicks?.value ?? 0) * 0.28),
      },
      {
        source: 'Email',
        target: 'Clicks',
        value: Math.round((clicks?.value ?? 0) * 0.18),
      },
    ],
  };
}

export default function MarketingAnalyticsCanvas({
  snapshot,
  filters,
  onFilterChange,
}: MarketingAnalyticsCanvasProps) {
  const [themeMode, setThemeMode] = useState<DashboardTheme>(readDashboardTheme);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setThemeMode(readDashboardTheme());
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-dashboard-theme'],
    });

    setThemeMode(readDashboardTheme());

    return () => observer.disconnect();
  }, []);

  const isDark = themeMode === 'dark';
  const campaignRows = buildCampaignRows(snapshot);
  const heatmap = buildHeatmapSeries();
  const sankey = buildFunnelSankey(snapshot);

  const axisColor = isDark ? '#94a3b8' : '#91a0b8';
  const gridColor = isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.14)';
  const chartText = isDark ? '#e2e8f0' : '#253245';
  const tooltipBackground = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.22)';

  const shellClass = 'dashboard-surface overflow-hidden';
  const panelClass = 'dashboard-surface p-5 md:p-6';
  const metricCardClass = 'dashboard-surface-soft p-4';
  const heroClass = 'border-b border-[var(--dashboard-border)] px-5 py-5 md:px-6';
  const eyebrowClass =
    'border border-[rgba(34,211,238,0.2)] bg-[rgba(34,211,238,0.1)] text-[#0ea5e9]';
  const titleClass = 'text-[var(--dashboard-text)]';
  const bodyTextClass = 'text-[var(--dashboard-text-soft)]';
  const subtleTextClass = 'text-[var(--dashboard-text-muted)]';
  const chipClass =
    'rounded-full bg-[rgba(124,92,255,0.08)] px-3 py-1.5 text-xs font-semibold text-[#7c5cff]';
  const rowBackgroundClass = 'bg-[var(--dashboard-surface-soft)] text-sm';
  const rowTextClass = 'text-[var(--dashboard-text)]';
  const rowSoftTextClass = 'text-[var(--dashboard-text-soft)]';
  const sectionIconTone = 'text-[var(--dashboard-accent)]';

  const trendOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      trigger: 'axis',
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: { color: chartText },
    },
    grid: { left: 36, right: 18, top: 24, bottom: 28 },
    xAxis: {
      type: 'category',
      data: snapshot.trend.map((item) => item.label),
      axisLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: axisColor },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: axisColor },
      splitLine: { lineStyle: { color: gridColor } },
    },
    series: [
      {
        name: 'Revenue atribuido',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 3, color: '#22d3ee' },
        itemStyle: { color: '#22d3ee' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(34,211,238,0.26)' },
              { offset: 1, color: 'rgba(34,211,238,0.02)' },
            ],
          },
        },
        data: snapshot.trend.map((item) => item.revenue),
      },
      {
        name: 'Referencia',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#a855f7' },
        data: snapshot.trend.map((item) => item.target),
      },
    ],
  };

  const treemapOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      formatter: '{b}: {c}',
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: { color: chartText },
    },
    series: [
      {
        type: 'treemap',
        roam: false,
        breadcrumb: { show: false },
        nodeClick: false,
        label: { color: '#ffffff', fontWeight: 600 },
        upperLabel: { show: false },
        itemStyle: {
          borderColor: isDark ? '#0f172a' : '#ffffff',
          borderWidth: 4,
          gapWidth: 4,
        },
        data: campaignRows.map((row, index) => ({
          name: row.name,
          value: row.revenue,
          itemStyle: {
            color:
              ['#22d3ee', '#8b5cf6', '#f59e0b', '#ec4899', '#34d399'][index] ??
              '#22d3ee',
          },
        })),
      },
    ],
  };

  const heatmapOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      position: 'top',
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: { color: chartText },
    },
    grid: { left: 76, right: 12, top: 18, bottom: 28 },
    xAxis: {
      type: 'category',
      data: heatmap.channels,
      splitArea: { show: true },
      axisLabel: { color: axisColor },
      axisLine: { lineStyle: { color: gridColor } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      data: heatmap.rows,
      splitArea: { show: true },
      axisLabel: { color: axisColor },
      axisLine: { lineStyle: { color: gridColor } },
      axisTick: { show: false },
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: false,
      orient: 'horizontal',
      left: 'center',
      bottom: 0,
      textStyle: { color: axisColor },
      inRange: {
        color: ['#172554', '#3b0764', '#7c3aed', '#22d3ee', '#f59e0b'],
      },
    },
    series: [
      {
        type: 'heatmap',
        data: heatmap.data,
        label: { show: true, color: '#ffffff', fontWeight: 700 },
      },
    ],
  };

  const sankeyOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      trigger: 'item',
      backgroundColor: tooltipBackground,
      borderColor: tooltipBorder,
      textStyle: { color: chartText },
    },
    series: [
      {
        type: 'sankey',
        left: 10,
        right: 10,
        top: 12,
        bottom: 12,
        emphasis: { focus: 'adjacency' },
        lineStyle: {
          color: 'gradient',
          curveness: 0.55,
          opacity: 0.5,
        },
        label: { color: chartText, fontWeight: 600 },
        itemStyle: {
          borderWidth: 0,
          color: '#8b5cf6',
        },
        data: sankey.nodes,
        links: sankey.links,
      },
    ],
  };

  return (
    <div className="w-full space-y-4">
      <section className={shellClass}>
        <div
          className={heroClass}
          style={{
            background:
              'linear-gradient(135deg, rgba(34,211,238,0.1) 0%, rgba(47,107,255,0.08) 52%, rgba(124,92,255,0.08) 100%)',
          }}
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div
                className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${eyebrowClass}`}
              >
                <Sparkles size={14} />
                Acquisition Desk
              </div>
              <h2 className={`text-3xl font-semibold tracking-[-0.05em] ${titleClass}`}>
                {snapshot.title}
              </h2>
              <p className={`mt-3 max-w-3xl text-sm leading-6 ${bodyTextClass}`}>
                Un tablero de adquisicion con otra composicion visual, sin romper la
                coherencia del sistema en modo light o dark.
              </p>
            </div>
            <span className={chipClass}>{snapshot.accentLabel}</span>
          </div>
        </div>

        <div className="px-5 py-4 md:px-6">
          <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
        </div>

        <div className="grid gap-4 px-5 pb-5 md:grid-cols-2 xl:grid-cols-4 md:px-6">
          {snapshot.metrics.map((metric, index) => (
            <article key={metric.label} className={metricCardClass}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${subtleTextClass}`}>
                    {metric.label}
                  </p>
                  <p
                    className={`mt-2 text-3xl font-semibold tracking-[-0.04em] ${titleClass}`}
                  >
                    {formatMetricValue(metric.value, metric.format)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    metric.delta >= 0
                      ? isDark
                        ? 'bg-emerald-500/10 text-emerald-300'
                        : 'bg-[rgba(16,185,129,0.1)] text-[var(--dashboard-positive)]'
                      : isDark
                        ? 'bg-rose-500/10 text-rose-300'
                        : 'bg-[rgba(239,68,68,0.1)] text-[var(--dashboard-danger)]'
                  }`}
                >
                  {metric.delta > 0 ? '+' : ''}
                  {metric.delta}%
                </span>
              </div>

              <div className="mt-4 flex h-14 items-end gap-1.5">
                {[10, 18, 15, 14, 13, 16, 24, 29, 25, 22, 18, 12].map((value, barIndex) => (
                  <span
                    key={`${metric.label}-${barIndex}`}
                    className="w-full rounded-t-full"
                    style={{
                      height: `${value + index * 3}%`,
                      opacity: 0.42 + barIndex * 0.04,
                      background: 'rgba(47, 107, 255, 0.86)',
                    }}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_340px]">
        <article className={panelClass}>
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
                Rendimiento temporal
              </p>
              <h3 className={`mt-1 text-xl font-semibold tracking-[-0.03em] ${titleClass}`}>
                Revenue atribuido vs referencia
              </h3>
            </div>
            <TrendingUp size={18} className={sectionIconTone} />
          </div>
          <EChart option={trendOption} height={336} />
        </article>

        <article className={panelClass}>
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
                Inversion por canal
              </p>
              <h3 className={`mt-1 text-xl font-semibold tracking-[-0.03em] ${titleClass}`}>
                Treemap de campanas
              </h3>
            </div>
            <Megaphone size={18} className="text-[var(--dashboard-accent-3)]" />
          </div>
          <EChart option={treemapOption} height={336} />
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <article className={panelClass}>
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
                Matriz de calidad
              </p>
              <h3 className={`mt-1 text-xl font-semibold tracking-[-0.03em] ${titleClass}`}>
                Heatmap por dispositivo y canal
              </h3>
            </div>
            <Target size={18} className="text-[var(--dashboard-accent-3)]" />
          </div>
          <EChart option={heatmapOption} height={340} />
        </article>

        <article className={panelClass}>
          <div className="mb-5">
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
              Flujo de conversion
            </p>
            <h3 className={`mt-1 text-xl font-semibold tracking-[-0.03em] ${titleClass}`}>
              Sankey de adquisicion
            </h3>
          </div>
          <EChart option={sankeyOption} height={340} />
        </article>
      </section>

      <section className={panelClass}>
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
              Tabla operativa
            </p>
            <h3 className={`mt-1 text-xl font-semibold tracking-[-0.03em] ${titleClass}`}>
              Campanas prioritarias
            </h3>
          </div>
          <span
            className="rounded-full bg-[rgba(47,107,255,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--dashboard-accent)]"
          >
            {campaignRows.length} campanas rastreadas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className={`text-left text-xs font-semibold uppercase tracking-[0.18em] ${subtleTextClass}`}>
                <th className="px-3">Campana</th>
                <th className="px-3">Owner</th>
                <th className="px-3">Inversion</th>
                <th className="px-3">Revenue</th>
                <th className="px-3">ROAS</th>
                <th className="px-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {campaignRows.map((row) => (
                <tr key={row.name} className={rowBackgroundClass}>
                  <td className={`rounded-l-2xl px-3 py-4 font-semibold ${rowTextClass}`}>
                    {row.name}
                  </td>
                  <td className={`px-3 py-4 ${rowSoftTextClass}`}>{row.owner}</td>
                  <td className={`px-3 py-4 font-medium ${rowTextClass}`}>
                    {formatCompactCurrency(row.spend)}
                  </td>
                  <td className={`px-3 py-4 font-medium ${rowTextClass}`}>
                    {formatCompactCurrency(row.revenue)}
                  </td>
                  <td
                    className={`px-3 py-4 font-semibold ${
                      isDark ? 'text-cyan-300' : 'text-[var(--dashboard-accent)]'
                    }`}
                  >
                    {row.roas}x
                  </td>
                  <td className="rounded-r-2xl px-3 py-4">
                    <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      row.status === 'Escalando'
                        ? 'bg-[rgba(16,185,129,0.1)] text-[var(--dashboard-positive)]'
                        : row.status === 'Estable'
                          ? 'bg-[rgba(59,130,246,0.1)] text-[var(--dashboard-accent)]'
                          : 'bg-[rgba(245,158,11,0.12)] text-[var(--dashboard-warning)]'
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
      </section>
    </div>
  );
}
