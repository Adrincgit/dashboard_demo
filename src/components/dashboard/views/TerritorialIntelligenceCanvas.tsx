import { useState } from 'react';
import {
  ArrowRightLeft,
  Gauge,
  Map,
  Route,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import type { DashboardSnapshot, FilterState, IndustryKey, RangeKey } from '@/data/dashboard/dashboardSuite';
import {
  formatCompactCurrency,
  formatMetricValue,
} from '@/data/dashboard/dashboardSuite';
import EChart, { echarts } from '@/components/dashboard/charts/EChart';
import mexicoGeoJson from '@/data/dashboard/mexico-states.geo.json';

interface TerritorialIntelligenceCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

type TerritorialMetricKey = 'revenue' | 'growth' | 'risk';
type TerritorialViewMode = 'map' | 'ranking';

interface StateTerritoryRow {
  name: string;
  corridor: string;
  revenue: number;
  growth: number;
  risk: number;
  demand: number;
  coverage: number;
}

echarts.registerMap('mexico-territorial-demo', mexicoGeoJson as never);

const territorialStates: StateTerritoryRow[] = [
  { name: 'Baja California', corridor: 'Frontera norte', revenue: 312000, growth: 11.4, risk: 16, demand: 74, coverage: 89 },
  { name: 'Baja California Sur', corridor: 'Pacifico', revenue: 146000, growth: 9.2, risk: 18, demand: 58, coverage: 77 },
  { name: 'Sonora', corridor: 'Frontera norte', revenue: 284000, growth: 10.8, risk: 19, demand: 72, coverage: 84 },
  { name: 'Colima', corridor: 'Pacifico', revenue: 121000, growth: 8.6, risk: 20, demand: 53, coverage: 74 },
  { name: 'Nayarit', corridor: 'Pacifico', revenue: 134000, growth: 9.8, risk: 17, demand: 57, coverage: 76 },
  { name: 'Campeche', corridor: 'Sureste', revenue: 118000, growth: 7.2, risk: 24, demand: 48, coverage: 68 },
  { name: 'Quintana Roo', corridor: 'Sureste', revenue: 204000, growth: 14.9, risk: 22, demand: 69, coverage: 81 },
  { name: 'México', corridor: 'Centro-Bajio', revenue: 428000, growth: 13.1, risk: 29, demand: 88, coverage: 93 },
  { name: 'Morelos', corridor: 'Centro-Bajio', revenue: 164000, growth: 10.4, risk: 21, demand: 61, coverage: 79 },
  { name: 'Ciudad de Mexico', corridor: 'Centro-Bajio', revenue: 462000, growth: 15.8, risk: 27, demand: 91, coverage: 95 },
  { name: 'Querétaro', corridor: 'Centro-Bajio', revenue: 276000, growth: 17.4, risk: 15, demand: 77, coverage: 90 },
  { name: 'Tabasco', corridor: 'Sureste', revenue: 142000, growth: 8.1, risk: 28, demand: 56, coverage: 72 },
  { name: 'Chiapas', corridor: 'Sureste', revenue: 136000, growth: 7.6, risk: 31, demand: 51, coverage: 69 },
  { name: 'Nuevo León', corridor: 'Frontera norte', revenue: 486000, growth: 16.8, risk: 18, demand: 93, coverage: 96 },
  { name: 'Sinaloa', corridor: 'Pacifico', revenue: 233000, growth: 11.2, risk: 20, demand: 67, coverage: 82 },
  { name: 'Chihuahua', corridor: 'Frontera norte', revenue: 298000, growth: 12.6, risk: 23, demand: 78, coverage: 87 },
  { name: 'Veracruz', corridor: 'Golfo', revenue: 258000, growth: 9.6, risk: 30, demand: 73, coverage: 83 },
  { name: 'Zacatecas', corridor: 'Centro-Bajio', revenue: 148000, growth: 8.8, risk: 19, demand: 55, coverage: 71 },
  { name: 'Aguascalientes', corridor: 'Centro-Bajio', revenue: 176000, growth: 12.3, risk: 14, demand: 62, coverage: 86 },
  { name: 'Jalisco', corridor: 'Pacifico', revenue: 452000, growth: 14.1, risk: 20, demand: 90, coverage: 94 },
  { name: 'Michoacán', corridor: 'Pacifico', revenue: 216000, growth: 9.9, risk: 24, demand: 64, coverage: 78 },
  { name: 'Oaxaca', corridor: 'Sureste', revenue: 154000, growth: 7.4, risk: 32, demand: 52, coverage: 70 },
  { name: 'Puebla', corridor: 'Centro-Bajio', revenue: 247000, growth: 11.7, risk: 23, demand: 71, coverage: 84 },
  { name: 'Guerrero', corridor: 'Pacifico', revenue: 139000, growth: 7.9, risk: 29, demand: 49, coverage: 68 },
  { name: 'Tlaxcala', corridor: 'Centro-Bajio', revenue: 126000, growth: 8.7, risk: 17, demand: 47, coverage: 73 },
  { name: 'Tamaulipas', corridor: 'Frontera norte', revenue: 262000, growth: 10.5, risk: 34, demand: 75, coverage: 85 },
  { name: 'Coahuila', corridor: 'Frontera norte', revenue: 274000, growth: 11.6, risk: 22, demand: 76, coverage: 88 },
  { name: 'Yucatán', corridor: 'Sureste', revenue: 178000, growth: 12.8, risk: 16, demand: 63, coverage: 79 },
  { name: 'Durango', corridor: 'Frontera norte', revenue: 158000, growth: 8.9, risk: 21, demand: 57, coverage: 74 },
  { name: 'Guanajuato', corridor: 'Centro-Bajio', revenue: 318000, growth: 13.7, risk: 18, demand: 81, coverage: 91 },
  { name: 'San Luis Potosí', corridor: 'Centro-Bajio', revenue: 236000, growth: 10.9, risk: 20, demand: 68, coverage: 84 },
  { name: 'Hidalgo', corridor: 'Centro-Bajio', revenue: 171000, growth: 9.4, risk: 19, demand: 59, coverage: 77 },
];

const rangeOptions: Array<{ value: RangeKey; label: string }> = [
  { value: '7D', label: '7D' },
  { value: '30D', label: '30D' },
  { value: '90D', label: '90D' },
];

const industryLenses: Array<{ value: IndustryKey; label: string }> = [
  { value: 'all', label: 'General' },
  { value: 'retail', label: 'Retail' },
  { value: 'saas', label: 'SaaS' },
  { value: 'logistics', label: 'Logistica' },
];

function getRangeMultiplier(range: RangeKey) {
  if (range === '7D') {
    return 0.76;
  }

  if (range === '90D') {
    return 1.28;
  }

  return 1;
}

function getIndustryModifiers(industry: IndustryKey) {
  switch (industry) {
    case 'retail':
      return {
        Pacifico: { revenue: 1.08, growth: 1.06, risk: 0.96, demand: 1.12, coverage: 1.02 },
        'Centro-Bajio': { revenue: 1.12, growth: 1.08, risk: 0.98, demand: 1.1, coverage: 1.03 },
        'Frontera norte': { revenue: 0.98, growth: 0.94, risk: 1.04, demand: 0.96, coverage: 1 },
        Golfo: { revenue: 1.01, growth: 1.02, risk: 1.01, demand: 1.04, coverage: 1 },
        Sureste: { revenue: 1.03, growth: 1.05, risk: 0.97, demand: 1.08, coverage: 1.02 },
      };
    case 'saas':
      return {
        Pacifico: { revenue: 0.96, growth: 1.02, risk: 0.95, demand: 0.94, coverage: 0.99 },
        'Centro-Bajio': { revenue: 1.14, growth: 1.12, risk: 0.92, demand: 1.08, coverage: 1.04 },
        'Frontera norte': { revenue: 1.1, growth: 1.08, risk: 0.94, demand: 1.05, coverage: 1.03 },
        Golfo: { revenue: 0.93, growth: 0.98, risk: 1.02, demand: 0.92, coverage: 0.98 },
        Sureste: { revenue: 0.9, growth: 0.96, risk: 1.04, demand: 0.9, coverage: 0.97 },
      };
    case 'logistics':
      return {
        Pacifico: { revenue: 1.02, growth: 0.98, risk: 1.12, demand: 1.03, coverage: 1 },
        'Centro-Bajio': { revenue: 1.04, growth: 1.01, risk: 1.08, demand: 1.02, coverage: 1.01 },
        'Frontera norte': { revenue: 1.16, growth: 1.1, risk: 1.15, demand: 1.14, coverage: 1.05 },
        Golfo: { revenue: 1.09, growth: 1.05, risk: 1.11, demand: 1.08, coverage: 1.02 },
        Sureste: { revenue: 0.97, growth: 0.95, risk: 1.09, demand: 0.98, coverage: 0.99 },
      };
    default:
      return {
        Pacifico: { revenue: 1, growth: 1, risk: 1, demand: 1, coverage: 1 },
        'Centro-Bajio': { revenue: 1, growth: 1, risk: 1, demand: 1, coverage: 1 },
        'Frontera norte': { revenue: 1, growth: 1, risk: 1, demand: 1, coverage: 1 },
        Golfo: { revenue: 1, growth: 1, risk: 1, demand: 1, coverage: 1 },
        Sureste: { revenue: 1, growth: 1, risk: 1, demand: 1, coverage: 1 },
      };
  }
}

function getMetricDescriptor(metric: TerritorialMetricKey) {
  if (metric === 'growth') {
    return {
      label: 'Crecimiento',
      colorRange: ['#e0f2fe', '#38bdf8', '#1d4ed8'],
      formatter: (value: number) => `${value}%`,
    };
  }

  if (metric === 'risk') {
    return {
      label: 'Riesgo',
      colorRange: ['#dcfce7', '#f59e0b', '#dc2626'],
      formatter: (value: number) => `${value}%`,
    };
  }

  return {
    label: 'Revenue',
    colorRange: ['#dbeafe', '#60a5fa', '#155eef'],
    formatter: (value: number) => formatCompactCurrency(value),
  };
}

export default function TerritorialIntelligenceCanvas({
  snapshot,
  filters,
  onFilterChange,
}: TerritorialIntelligenceCanvasProps) {
  const [viewMode, setViewMode] = useState<TerritorialViewMode>('map');
  const [activeMetric, setActiveMetric] = useState<TerritorialMetricKey>('revenue');

  const rangeMultiplier = getRangeMultiplier(filters.range);
  const industryModifiers = getIndustryModifiers(filters.industry);
  const metricDescriptor = getMetricDescriptor(activeMetric);

  const adjustedStates = territorialStates.map((state) => {
    const modifier = industryModifiers[state.corridor as keyof typeof industryModifiers] ?? {
      revenue: 1,
      growth: 1,
      risk: 1,
      demand: 1,
      coverage: 1,
    };

    return {
      ...state,
      revenue: Math.round(state.revenue * rangeMultiplier * modifier.revenue),
      growth: Number((state.growth * modifier.growth).toFixed(1)),
      risk: Math.round(state.risk * modifier.risk),
      demand: Math.round(state.demand * rangeMultiplier * modifier.demand),
      coverage: Math.min(99, Math.round(state.coverage * modifier.coverage)),
    };
  });

  const sortedStates = [...adjustedStates].sort((left, right) => right[activeMetric] - left[activeMetric]);
  const leadingStates = sortedStates.slice(0, 7);
  const laggingStates = [...sortedStates].reverse().slice(0, 4);

  const corridorSummary = Object.entries(
    adjustedStates.reduce<Record<string, { revenue: number; demand: number; risk: number; states: number }>>(
      (accumulator, state) => {
        if (!accumulator[state.corridor]) {
          accumulator[state.corridor] = { revenue: 0, demand: 0, risk: 0, states: 0 };
        }

        accumulator[state.corridor].revenue += state.revenue;
        accumulator[state.corridor].demand += state.demand;
        accumulator[state.corridor].risk += state.risk;
        accumulator[state.corridor].states += 1;
        return accumulator;
      },
      {},
    ),
  ).map(([corridor, values]) => ({
    corridor,
    revenue: values.revenue,
    demand: Math.round(values.demand / values.states),
    risk: Math.round(values.risk / values.states),
    states: values.states,
  })).sort((left, right) => right.revenue - left.revenue);

  const mapSeriesData = adjustedStates.map((state) => ({
    name: state.name,
    value: state[activeMetric],
    groupId: state.name,
    revenue: state.revenue,
    growth: state.growth,
    risk: state.risk,
    corridor: state.corridor,
    coverage: state.coverage,
  }));

  const motionOption =
    viewMode === 'map'
      ? {
          backgroundColor: 'transparent',
          animationDurationUpdate: 900,
          animationEasingUpdate: 'cubicInOut',
          tooltip: {
            trigger: 'item',
            backgroundColor: '#ffffff',
            borderColor: 'rgba(148,163,184,0.22)',
            textStyle: { color: '#253245' },
            formatter: (params: { data: typeof mapSeriesData[number] }) => {
              const item = params.data;
              return `${item.name}<br/>Revenue: ${formatCompactCurrency(item.revenue)}<br/>Crecimiento: ${item.growth}%<br/>Riesgo: ${item.risk}%<br/>Corredor: ${item.corridor}`;
            },
          },
          visualMap: {
            min: Math.min(...mapSeriesData.map((item) => item.value)),
            max: Math.max(...mapSeriesData.map((item) => item.value)),
            left: 'center',
            bottom: 8,
            orient: 'horizontal',
            textStyle: { color: '#91a0b8' },
            inRange: {
              color: metricDescriptor.colorRange,
            },
          },
          series: [
            {
              id: 'territorial-motion',
              name: metricDescriptor.label,
              type: 'map',
              map: 'mexico-territorial-demo',
              roam: false,
              universalTransition: true,
              emphasis: {
                label: { show: true, color: '#0f172a', fontWeight: 700 },
                itemStyle: {
                  areaColor: '#fde68a',
                  borderColor: '#0f172a',
                  borderWidth: 1.2,
                },
              },
              itemStyle: {
                borderColor: '#ffffff',
                borderWidth: 1,
              },
              label: {
                show: false,
              },
              data: mapSeriesData,
            },
          ],
        }
      : {
          backgroundColor: 'transparent',
          animationDurationUpdate: 900,
          animationEasingUpdate: 'cubicInOut',
          grid: { left: 110, right: 28, top: 18, bottom: 24 },
          tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#ffffff',
            borderColor: 'rgba(148,163,184,0.22)',
            textStyle: { color: '#253245' },
            formatter: (params: Array<{ data: typeof mapSeriesData[number] }>) => {
              const item = params[0]?.data;
              if (!item) {
                return '';
              }

              return `${item.name}<br/>${metricDescriptor.label}: ${metricDescriptor.formatter(item.value)}<br/>Revenue: ${formatCompactCurrency(item.revenue)}<br/>Riesgo: ${item.risk}%`;
            },
          },
          xAxis: {
            type: 'value',
            axisLabel: { color: '#91a0b8' },
            splitLine: { lineStyle: { color: 'rgba(148,163,184,0.14)' } },
          },
          yAxis: {
            type: 'category',
            data: leadingStates.map((state) => state.name),
            axisLabel: { color: '#253245', fontWeight: 600 },
            axisTick: { show: false },
            axisLine: { show: false },
          },
          series: [
            {
              id: 'territorial-motion',
              type: 'bar',
              universalTransition: true,
              data: leadingStates.map((state) => ({
                name: state.name,
                value: state[activeMetric],
                groupId: state.name,
                revenue: state.revenue,
                growth: state.growth,
                risk: state.risk,
                corridor: state.corridor,
              })),
              label: {
                show: true,
                position: 'right',
                color: '#253245',
                formatter: (params: { value: number }) => metricDescriptor.formatter(params.value),
              },
              itemStyle: {
                borderRadius: [0, 10, 10, 0],
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    { offset: 0, color: '#0f766e' },
                    { offset: 1, color: '#155eef' },
                  ],
                },
              },
            },
          ],
        };

  const corridorOption = {
    backgroundColor: 'transparent',
    animation: false,
    grid: { left: 90, right: 12, top: 12, bottom: 8 },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#91a0b8' },
      splitLine: { lineStyle: { color: 'rgba(148,163,184,0.12)' } },
    },
    yAxis: {
      type: 'category',
      data: corridorSummary.map((item) => item.corridor),
      axisLabel: { color: '#253245', fontWeight: 600 },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#253245' },
    },
    series: [
      {
        type: 'bar',
        data: corridorSummary.map((item) => item.revenue),
        barWidth: 16,
        itemStyle: {
          borderRadius: 999,
          color: '#155eef',
        },
      },
    ],
  };

  const heatmapMonths = filters.range === '90D'
    ? ['Q1', 'Q2', 'Q3', 'Q4']
    : filters.range === '7D'
      ? ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom']
      : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];

  const corridorDemandMatrix = corridorSummary.flatMap((item, rowIndex) =>
    heatmapMonths.map((month, columnIndex) => [
      columnIndex,
      rowIndex,
      Math.round(
        item.demand *
          (filters.range === '7D' ? 0.9 : filters.range === '90D' ? 1.08 : 1) *
          (0.82 + columnIndex * 0.06),
      ),
      month,
    ]),
  );

  const demandHeatmapOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      position: 'top',
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#253245' },
      formatter: (params: { data: [number, number, number, string] }) => {
        const corridor = corridorSummary[params.data[1]];
        return `${corridor.corridor}<br/>${params.data[3]}: ${params.data[2]} pts`;
      },
    },
    grid: { left: 110, right: 16, top: 18, bottom: 26 },
    xAxis: {
      type: 'category',
      data: heatmapMonths,
      splitArea: { show: true },
      axisLabel: { color: '#91a0b8' },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.16)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      data: corridorSummary.map((item) => item.corridor),
      splitArea: { show: true },
      axisLabel: { color: '#253245', fontWeight: 600 },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.16)' } },
      axisTick: { show: false },
    },
    visualMap: {
      min: Math.min(...corridorDemandMatrix.map((item) => item[2] as number)),
      max: Math.max(...corridorDemandMatrix.map((item) => item[2] as number)),
      orient: 'horizontal',
      left: 'center',
      bottom: 0,
      textStyle: { color: '#91a0b8' },
      inRange: {
        color: ['#dbeafe', '#60a5fa', '#155eef', '#0f766e'],
      },
    },
    series: [
      {
        type: 'heatmap',
        data: corridorDemandMatrix,
        label: { show: true, color: '#ffffff', fontWeight: 700 },
      },
    ],
  };

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div
          className="border-b border-[var(--dashboard-border)] px-5 py-5 text-white md:px-6"
          style={{ background: snapshot.bannerGradient }}
        >
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                <Map size={14} />
                Geographic command
              </div>
              <h2 className="text-3xl font-bold tracking-[-0.05em]">{snapshot.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/80 md:text-base">
                Mapa narrativo de Mexico para leer cobertura, revenue por estado,
                oportunidades por corredor y presion logistica sin parecer otro dashboard mas del monton.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[24px] border border-white/12 bg-white/10 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Rango
                </p>
                <div className="mt-3 flex gap-2">
                  {rangeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onFilterChange('range', option.value)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        filters.range === option.value
                          ? 'bg-white text-[#155eef]'
                          : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-white/12 bg-white/10 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Lente
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industryLenses.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onFilterChange('industry', option.value)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        filters.industry === option.value
                          ? 'bg-white text-[#155eef]'
                          : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 px-5 py-5 md:grid-cols-2 xl:grid-cols-4 md:px-6">
          {snapshot.metrics.map((metric, index) => (
            <article key={metric.label} className="dashboard-surface-soft p-4">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--dashboard-surface)] text-[var(--dashboard-accent)]">
                  {index === 0 ? (
                    <Gauge size={18} />
                  ) : index === 1 ? (
                    <TrendingUp size={18} />
                  ) : index === 2 ? (
                    <ArrowRightLeft size={18} />
                  ) : (
                    <ShieldAlert size={18} />
                  )}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    metric.delta >= 0
                      ? 'text-[var(--dashboard-positive)]'
                      : 'text-[var(--dashboard-danger)]'
                  }`}
                >
                  {metric.delta > 0 ? '+' : ''}
                  {metric.delta}%
                </span>
              </div>
              <p className="mt-4 text-sm text-[var(--dashboard-text-soft)]">{metric.label}</p>
              <p className="mt-2 text-[2rem] font-semibold leading-none tracking-[-0.05em] text-[var(--dashboard-text)]">
                {formatMetricValue(metric.value, metric.format)}
              </p>
              <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{metric.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_360px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Mapa nacional
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--dashboard-text)]">
                Mexico por estado: mapa y ranking
              </h3>
              <p className="mt-2 text-sm text-[var(--dashboard-text-soft)]">
                Cambia entre lectura geografica y ranking sin salir del mismo bloque.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {([
                { value: 'revenue', label: 'Revenue' },
                { value: 'growth', label: 'Crecimiento' },
                { value: 'risk', label: 'Riesgo' },
              ] as Array<{ value: TerritorialMetricKey; label: string }>).map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setActiveMetric(item.value)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    activeMetric === item.value
                      ? 'bg-[rgba(21,94,239,0.1)] text-[#155eef]'
                      : 'bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {([
                { value: 'map', label: 'Mapa' },
                { value: 'ranking', label: 'Ranking' },
              ] as Array<{ value: TerritorialViewMode; label: string }>).map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setViewMode(item.value)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    viewMode === item.value
                      ? 'bg-[rgba(15,118,110,0.1)] text-[#0f766e]'
                      : 'bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <EChart option={motionOption} height={520} />
        </article>

        <div className="space-y-4">
          <article className="dashboard-surface p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  Oportunidad por corredor
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                  Corredores clave
                </h3>
              </div>
              <Route size={18} className="text-[var(--dashboard-accent)]" />
            </div>

            <EChart option={corridorOption} height={220} />
          </article>

          <article className="dashboard-surface p-5 md:p-6">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Señales ejecutivas
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Oportunidades inmediatas
              </h3>
            </div>

            <div className="space-y-3">
              {corridorSummary.slice(0, 3).map((corridor) => (
                <div
                  key={corridor.corridor}
                  className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-[var(--dashboard-text)]">
                        {corridor.corridor}
                      </p>
                      <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">
                        {corridor.states} estados activos
                      </p>
                    </div>
                    <span className="rounded-full bg-[rgba(15,118,110,0.1)] px-2.5 py-1 text-xs font-semibold text-[#0f766e]">
                      {corridor.demand} pts
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-[var(--dashboard-text-soft)]">Revenue</span>
                    <span className="font-semibold text-[var(--dashboard-text)]">
                      {formatCompactCurrency(corridor.revenue)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-[var(--dashboard-text-soft)]">Riesgo promedio</span>
                    <span className="font-semibold text-[var(--dashboard-warning)]">
                      {corridor.risk}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-4 2xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              Demanda estacional
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
              Heatmap por corredor y temporada
            </h3>
            <p className="mt-2 text-sm text-[var(--dashboard-text-soft)]">
              Una lectura secundaria para detectar donde se concentra la presion territorial.
            </p>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[680px] 2xl:min-w-0">
              <EChart option={demandHeatmapOption} height={340} />
            </div>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Tabla territorial
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Estados lideres y bajo observacion
              </h3>
            </div>
            <span className="rounded-full bg-[rgba(21,94,239,0.08)] px-3 py-1.5 text-xs font-semibold text-[#155eef]">
              {metricDescriptor.label} activo
            </span>
          </div>

          <div className="hidden overflow-x-auto xl:block">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  <th className="px-3">Estado</th>
                  <th className="px-3">Revenue</th>
                  <th className="px-3">Growth</th>
                  <th className="px-3">Risk</th>
                  <th className="px-3">Corredor</th>
                </tr>
              </thead>
              <tbody>
                {leadingStates.slice(0, 5).map((state) => (
                  <tr key={state.name} className="bg-[var(--dashboard-surface-soft)] text-sm">
                    <td className="rounded-l-2xl px-3 py-4 font-semibold text-[var(--dashboard-text)]">
                      {state.name}
                    </td>
                    <td className="px-3 py-4 font-medium text-[var(--dashboard-text)]">
                      {formatCompactCurrency(state.revenue)}
                    </td>
                    <td className="px-3 py-4 text-[var(--dashboard-positive)]">{state.growth}%</td>
                    <td className="px-3 py-4 text-[var(--dashboard-warning)]">{state.risk}%</td>
                    <td className="rounded-r-2xl px-3 py-4 text-[var(--dashboard-text-soft)]">
                      {state.corridor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 xl:hidden">
            {leadingStates.slice(0, 5).map((state) => (
              <div
                key={state.name}
                className="rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--dashboard-text)]">{state.name}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{state.corridor}</p>
                  </div>
                  <span className="rounded-full bg-[rgba(21,94,239,0.08)] px-2.5 py-1 text-xs font-semibold text-[#155eef]">
                    {metricDescriptor.formatter(state[activeMetric])}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-[var(--dashboard-surface)] px-3 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dashboard-text-muted)]">
                      Revenue
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[var(--dashboard-text)]">
                      {formatCompactCurrency(state.revenue)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[var(--dashboard-surface)] px-3 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dashboard-text-muted)]">
                      Growth
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[var(--dashboard-positive)]">
                      {state.growth}%
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[var(--dashboard-surface)] px-3 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dashboard-text-muted)]">
                      Risk
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[var(--dashboard-warning)]">
                      {state.risk}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {laggingStates.map((state) => (
              <div
                key={state.name}
                className="rounded-[22px] border border-[rgba(245,158,11,0.18)] bg-[rgba(245,158,11,0.06)] p-4"
              >
                <p className="text-sm font-semibold text-[var(--dashboard-text)]">{state.name}</p>
                <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{state.corridor}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-[var(--dashboard-text-soft)]">Revenue</span>
                  <span className="font-semibold text-[var(--dashboard-text)]">
                    {formatCompactCurrency(state.revenue)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-[var(--dashboard-text-soft)]">Riesgo</span>
                  <span className="font-semibold text-[var(--dashboard-warning)]">{state.risk}%</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
