import {
  CalendarClock,
  MonitorPlay,
  Sparkles,
  Users,
} from 'lucide-react';
import type { DashboardSnapshot, FilterState } from '@/data/dashboard/dashboardSuite';
import { formatMetricValue } from '@/data/dashboard/dashboardSuite';
import DashboardFilterGrid from '@/components/dashboard/shell/DashboardFilterGrid';
import EChart from '@/components/dashboard/charts/EChart';

interface ContentPerformanceCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const calendarData = [
  ['2026-04-01', 4], ['2026-04-02', 2], ['2026-04-03', 1], ['2026-04-04', 0], ['2026-04-05', 3],
  ['2026-04-06', 2], ['2026-04-07', 4], ['2026-04-08', 5], ['2026-04-09', 2], ['2026-04-10', 1],
  ['2026-04-11', 0], ['2026-04-12', 3], ['2026-04-13', 4], ['2026-04-14', 5], ['2026-04-15', 2],
  ['2026-04-16', 1], ['2026-04-17', 4], ['2026-04-18', 3], ['2026-04-19', 2], ['2026-04-20', 4],
  ['2026-04-21', 5], ['2026-04-22', 2], ['2026-04-23', 4], ['2026-04-24', 1], ['2026-04-25', 0],
  ['2026-04-26', 3], ['2026-04-27', 4], ['2026-04-28', 5], ['2026-04-29', 2], ['2026-04-30', 3],
];

export default function ContentPerformanceCanvas({
  snapshot,
  filters,
  onFilterChange,
}: ContentPerformanceCanvasProps) {
  const platformCards = [
    {
      platform: 'YouTube',
      icon: '/icons/youtube_ico.webp',
      value: snapshot.performers[0]?.amount ?? 0,
      delta: 12.5,
      piezas: 847,
      tone: '#ef4444',
    },
    {
      platform: 'TikTok',
      icon: '/icons/tiktok_ico.webp',
      value: snapshot.performers[1]?.amount ?? 0,
      delta: 28.3,
      piezas: 1234,
      tone: '#111827',
    },
    {
      platform: 'Instagram',
      icon: '/icons/instagram_ico.webp',
      value: snapshot.performers[2]?.amount ?? 0,
      delta: 15.7,
      piezas: 456,
      tone: '#ec4899',
    },
    {
      platform: 'Twitch',
      icon: '/icons/twitch_ico.webp',
      value: snapshot.performers[3]?.amount ?? 0,
      delta: 8.9,
      piezas: 892,
      tone: '#8b5cf6',
    },
  ];

  const topContentRows = [
    {
      titulo: 'Infinity 2026',
      plataforma: 'YouTube',
      icon: '/icons/youtube_ico.webp',
      imagen: '/image/global/disney.avif',
      metricas: '2.4M vistas | 145K likes | 12.3K comentarios',
      duracion: '45:23',
      edad: 'Hace 2 dias',
    },
    {
      titulo: 'Top 10 drinking glasses',
      plataforma: 'YouTube',
      icon: '/icons/youtube_ico.webp',
      imagen: '/image/global/glasses.webp',
      metricas: '1.8M vistas | 98K likes | 8.5K comentarios',
      duracion: '12:45',
      edad: 'Hace 5 dias',
    },
    {
      titulo: 'Petco Park',
      plataforma: 'TikTok',
      icon: '/icons/tiktok_ico.webp',
      imagen: '/image/global/parque.avif',
      metricas: '1.2M vistas | 76K likes | 5.2K comentarios',
      duracion: '28:15',
      edad: 'Hace 1 semana',
    },
    {
      titulo: 'Live Christmas Song',
      plataforma: 'Instagram',
      icon: '/icons/instagram_ico.webp',
      imagen: '/image/global/chritsmas.webp',
      metricas: '980K vistas | 62K likes | 3.8K comentarios',
      duracion: '15:30',
      edad: 'Hace 2 semanas',
    },
    {
      titulo: 'Beach Recap',
      plataforma: 'Twitch',
      icon: '/icons/twitch_ico.webp',
      imagen: '/image/global/playa.avif',
      metricas: '756K vistas | 45K likes | 2.1K comentarios',
      duracion: '1:32:10',
      edad: 'Hace 3 semanas',
    },
  ];

  const actividad = [
    { label: 'Video subido', detail: 'Tutorial Flutter: Animaciones', time: 'Hace 2 horas', tone: '#22c55e' },
    { label: 'Video editado', detail: 'Desarrollo Web Moderno - Parte 3', time: 'Hace 5 horas', tone: '#f59e0b' },
    { label: 'Video programado', detail: 'Mejores practicas de codigo', time: 'Manana 10:00 AM', tone: '#06b6d4' },
    { label: 'Comentarios', detail: '45 nuevos en ultimos videos', time: 'Hace 1 dia', tone: '#8b5cf6' },
  ];

  const scatterData = [
    ['Tutoriales', 68, 82, 120],
    ['Short Clips', 84, 74, 160],
    ['Lives', 57, 66, 92],
    ['Reviews', 72, 79, 110],
    ['Behind Scenes', 63, 58, 70],
    ['Stories', 88, 46, 52],
  ];

  const calendarOption = {
    backgroundColor: 'transparent',
    animation: false,
    tooltip: {
      formatter: (params: { value: [string, number] }) =>
        `${params.value[0]}<br/>${params.value[1]} publicaciones`,
      backgroundColor: '#ffffff',
      borderColor: 'rgba(148,163,184,0.22)',
      textStyle: { color: '#0f172a' },
    },
    visualMap: {
      min: 0,
      max: 5,
      show: false,
      inRange: {
        color: ['#eef2ff', '#ddd6fe', '#c4b5fd', '#f9a8d4', '#f59e0b'],
      },
    },
    calendar: {
      top: 24,
      left: 30,
      right: 24,
      cellSize: ['auto', 20],
      range: '2026-04',
      itemStyle: {
        borderWidth: 3,
        borderColor: '#ffffff',
        borderRadius: 8,
      },
      splitLine: { show: false },
      yearLabel: { show: false },
      monthLabel: { color: '#253245' },
      dayLabel: {
        color: '#91a0b8',
        firstDay: 1,
      },
    },
    series: [
      {
        type: 'heatmap',
        coordinateSystem: 'calendar',
        data: calendarData,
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
        `${params.data[0]}<br/>Engagement: ${params.data[1]}<br/>Retencion: ${params.data[2]}<br/>Volumen: ${params.data[3]}K`,
    },
    grid: { left: 34, right: 12, top: 18, bottom: 28 },
    xAxis: {
      type: 'value',
      name: 'Engagement',
      nameTextStyle: { color: '#91a0b8' },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.2)' } },
      axisLabel: { color: '#91a0b8' },
      splitLine: { lineStyle: { color: 'rgba(148,163,184,0.12)' } },
    },
    yAxis: {
      type: 'value',
      name: 'Retencion',
      nameTextStyle: { color: '#91a0b8' },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.2)' } },
      axisLabel: { color: '#91a0b8' },
      splitLine: { lineStyle: { color: 'rgba(148,163,184,0.12)' } },
    },
    series: [
      {
        type: 'scatter',
        data: scatterData,
        symbolSize: (value: number[]) => Math.max(18, value[3] / 2),
        itemStyle: {
          color: {
            type: 'radial',
            x: 0.4,
            y: 0.3,
            r: 1,
            colorStops: [
              { offset: 0, color: '#f472b6' },
              { offset: 1, color: '#8b5cf6' },
            ],
          },
          opacity: 0.9,
        },
        label: {
          show: true,
          formatter: (params: { data: [string] }) => params.data[0],
          color: '#253245',
          fontWeight: 600,
          position: 'top',
        },
      },
    ],
  };

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#fdf2f8_0%,#eef2ff_54%,#fff7ed_100%)] px-5 py-5 md:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(139,92,246,0.14)] bg-[rgba(139,92,246,0.08)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b5cf6]">
                <MonitorPlay size={14} />
                Sala Editorial
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[var(--dashboard-text)]">
                {snapshot.title}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--dashboard-text-soft)]">
                Esta vista se mueve hacia un lenguaje de media room con calendario editorial, formatos y desempeno por plataforma.
              </p>
            </div>
            <span className="rounded-full bg-[rgba(139,92,246,0.08)] px-3 py-1.5 text-xs font-semibold text-[#8b5cf6]">
              {snapshot.accentLabel}
            </span>
          </div>
        </div>

        <div className="px-5 py-4 md:px-6">
          <DashboardFilterGrid filters={filters} onFilterChange={onFilterChange} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {platformCards.map((item) => (
          <article
            key={item.platform}
            className="rounded-[28px] border bg-[var(--dashboard-surface)] p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
            style={{ borderColor: `${item.tone}24` }}
          >
            <span
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${item.tone}12` }}
            >
              <img src={item.icon} alt={item.platform} className="h-7 w-7 object-contain" loading="lazy" />
            </span>
            <p className="text-sm font-medium text-[var(--dashboard-text-soft)]">{item.platform}</p>
            <p className="mt-2 text-[2.15rem] font-semibold tracking-[-0.05em]" style={{ color: item.tone }}>
              {formatMetricValue(item.value, 'number')}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--dashboard-positive)]">+{item.delta}%</p>
            <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{item.piezas} piezas</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.28fr)_360px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Top contenido
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Videos mas populares
              </h3>
            </div>
            <a href="#calendario-editorial" className="text-sm font-semibold text-[#8b5cf6]">
              Ver calendario
            </a>
          </div>

          <div className="space-y-3">
            {topContentRows.map((row, index) => (
              <div
                key={row.titulo}
                className="grid gap-4 rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4 md:grid-cols-[148px_minmax(0,1fr)]"
              >
                <div className="relative overflow-hidden rounded-[18px] bg-[var(--dashboard-surface)]">
                  <img
                    src={row.imagen}
                    alt={row.titulo}
                    className="h-[96px] w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 rounded-md bg-[rgba(15,23,42,0.82)] px-1.5 py-1 text-[10px] font-semibold text-white">
                    {row.duracion}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="truncate font-semibold text-[var(--dashboard-text)]">{row.titulo}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-[var(--dashboard-text-soft)]">
                        <img src={row.icon} alt={row.plataforma} className="h-4 w-4 object-contain" loading="lazy" />
                        {row.plataforma}
                      </div>
                    </div>
                    <span className="rounded-full bg-[rgba(139,92,246,0.08)] px-2.5 py-1 text-xs font-semibold text-[#8b5cf6]">
                      Top {index + 1}
                    </span>
                  </div>
                  <div className="mt-3 text-sm text-[var(--dashboard-text-soft)]">{row.metricas}</div>
                  <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{row.edad}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <div className="space-y-4">
          <article className="dashboard-surface p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  Actividad reciente
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                  Senales editoriales
                </h3>
              </div>
              <Users size={18} className="text-[#8b5cf6]" />
            </div>

            <div className="space-y-3">
              {actividad.map((item) => (
                <div key={item.label} className="flex items-start gap-3 rounded-[20px] bg-[var(--dashboard-surface-soft)] px-4 py-4">
                  <span
                    className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${item.tone}16`, color: item.tone }}
                  >
                    <Sparkles size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--dashboard-text)]">{item.label}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{item.detail}</p>
                    <p className="mt-2 text-xs text-[var(--dashboard-text-muted)]">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-surface p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                  Cola de publicacion
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                  Contenido programado
                </h3>
              </div>
              <CalendarClock size={18} className="text-[#ef4444]" />
            </div>

            <div className="space-y-4">
              {snapshot.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-[var(--dashboard-text-soft)]">{metric.label}</span>
                    <span className="font-semibold text-[var(--dashboard-text)]">
                      {formatMetricValue(metric.value, metric.format)}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--dashboard-surface-soft)]">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#ef4444_0%,#8b5cf6_100%)]"
                      style={{ width: `${Math.min(100, 48 + metric.delta * 2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <article id="calendario-editorial" className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Publishing cadence
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Calendario editorial
              </h3>
            </div>
            <CalendarClock size={18} className="text-[#8b5cf6]" />
          </div>
          <EChart option={calendarOption} height={330} />
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Performance por formato
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Burbujas de engagement y retencion
              </h3>
            </div>
            <MonitorPlay size={18} className="text-[#8b5cf6]" />
          </div>
          <EChart option={scatterOption} height={330} />
        </article>
      </section>
    </div>
  );
}
