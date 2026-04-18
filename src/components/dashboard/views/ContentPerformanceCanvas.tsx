import {
  Activity,
  CalendarClock,
  Clapperboard,
  MonitorPlay,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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

interface ContentPerformanceCanvasProps {
  snapshot: DashboardSnapshot;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

interface PlatformCard {
  platform: string;
  value: number;
  delta: number;
  videos: number;
  tone: string;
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

export default function ContentPerformanceCanvas({
  snapshot,
  filters,
  onFilterChange,
}: ContentPerformanceCanvasProps) {
  const platformCards: PlatformCard[] = [
    {
      platform: 'YouTube',
      value: snapshot.performers[0]?.amount ?? 0,
      delta: 12.5,
      videos: 847,
      tone: '#ef4444',
    },
    {
      platform: 'TikTok',
      value: snapshot.performers[1]?.amount ?? 0,
      delta: 28.3,
      videos: 1234,
      tone: '#111827',
    },
    {
      platform: 'Instagram',
      value: snapshot.performers[2]?.amount ?? 0,
      delta: 15.7,
      videos: 456,
      tone: '#ec4899',
    },
    {
      platform: 'Twitch',
      value: snapshot.performers[3]?.amount ?? 0,
      delta: 8.9,
      videos: 892,
      tone: '#8b5cf6',
    },
  ];

  const topContentRows = [
    { title: 'Infinity 2026', platform: 'YouTube', views: '2.4M', likes: '145K', comments: '12.3K', duration: '45:23', age: 'Hace 2 dias' },
    { title: 'Top 10 drinking glasses', platform: 'YouTube', views: '1.8M', likes: '98K', comments: '8.5K', duration: '12:45', age: 'Hace 5 dias' },
    { title: 'Petco Park', platform: 'TikTok', views: '1.2M', likes: '76K', comments: '5.2K', duration: '28:15', age: 'Hace 1 semana' },
    { title: 'Live Christmas Song', platform: 'Instagram', views: '980K', likes: '62K', comments: '3.8K', duration: '15:30', age: 'Hace 2 semanas' },
    { title: 'Sesame Place', platform: 'Twitch', views: '756K', likes: '45K', comments: '2.1K', duration: '1:32:10', age: 'Hace 3 semanas' },
  ];

  const recentActivity = [
    { label: 'Video subido', detail: 'Tutorial Flutter: Animaciones', time: 'Hace 2 horas', tone: '#22c55e' },
    { label: 'Video editado', detail: 'Desarrollo Web Moderno - Parte 3', time: 'Hace 5 horas', tone: '#f59e0b' },
    { label: 'Video programado', detail: 'Mejores Practicas de Codigo', time: 'Manana 10:00 AM', tone: '#06b6d4' },
    { label: 'Comentarios', detail: '45 nuevos en ultimos videos', time: 'Hace 1 dia', tone: '#8b5cf6' },
  ];

  const scheduledContent = [
    { title: 'New event', platform: 'YouTube', slot: 'Manana' },
    { title: 'Car effect', platform: 'Instagram', slot: 'En 2 dias' },
    { title: 'Stream: Apps con IA', platform: 'Twitch', slot: 'Viernes 8 PM' },
  ];

  const formatMix = snapshot.categories.map((item) => ({
    ...item,
    views: Math.round((snapshot.metrics[0]?.value ?? 0) * (item.value / 100)),
  }));

  return (
    <div className="w-full space-y-4">
      <section className="dashboard-surface overflow-hidden">
        <div className="border-b border-[var(--dashboard-border)] bg-[linear-gradient(135deg,#201234_0%,#52217b_54%,#ef4444_100%)] px-5 py-5 text-white md:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/72">
                <MonitorPlay size={14} />
                Media room
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.05em]">{snapshot.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/80">
                Este dashboard cambia por completo la lectura: menos look ejecutivo y mas sala editorial con plataformas, contenidos y cadencia de publicacion.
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
        {platformCards.map((item) => (
          <article
            key={item.platform}
            className="dashboard-surface border"
            style={{ borderColor: `${item.tone}35` }}
          >
            <div className="flex min-h-[214px] flex-col items-center justify-center px-5 py-6 text-center">
              <span
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${item.tone}12`, color: item.tone }}
              >
                <Play size={22} />
              </span>
              <p className="text-[2.15rem] font-semibold tracking-[-0.05em]" style={{ color: item.tone }}>
                {formatMetricValue(item.value, 'number')}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--dashboard-positive)]">+{item.delta}%</p>
              <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{item.videos} videos</p>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_360px]">
        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Top content
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Videos mas populares
              </h3>
            </div>
            <a href="#content-trend" className="text-sm font-semibold text-[#8b5cf6]">
              Ver audiencia
            </a>
          </div>

          <div className="space-y-3">
            {topContentRows.map((row, index) => (
              <div
                key={row.title}
                className="grid gap-4 rounded-[22px] border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] p-4 md:grid-cols-[112px_minmax(0,1fr)]"
              >
                <div className="relative flex h-[84px] items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(139,92,246,0.14),rgba(239,68,68,0.08))]">
                  <Clapperboard size={24} className="text-[#8b5cf6]" />
                  <span className="absolute bottom-2 right-2 rounded-md bg-[rgba(15,23,42,0.82)] px-1.5 py-1 text-[10px] font-semibold text-white">
                    {row.duration}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="truncate font-semibold text-[var(--dashboard-text)]">{row.title}</p>
                      <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{row.platform}</p>
                    </div>
                    <span className="rounded-full bg-[rgba(139,92,246,0.08)] px-2.5 py-1 text-xs font-semibold text-[#8b5cf6]">
                      Top {index + 1}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--dashboard-text-soft)]">
                    <span>{row.views} vistas</span>
                    <span>{row.likes} likes</span>
                    <span>{row.comments} comments</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{row.age}</p>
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
                  Recent activity
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                  Actividad reciente
                </h3>
              </div>
              <Activity size={18} className="text-[#8b5cf6]" />
            </div>

            <div className="space-y-3">
              {recentActivity.map((item) => (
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
                  Publishing queue
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                  Contenido programado
                </h3>
              </div>
              <CalendarClock size={18} className="text-[#ef4444]" />
            </div>

            <div className="space-y-3">
              {scheduledContent.map((item) => (
                <div key={item.title} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 rounded-[20px] bg-[var(--dashboard-surface-soft)] p-3">
                  <div className="flex h-[72px] items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(239,68,68,0.12),rgba(139,92,246,0.12))]">
                    <Play size={20} className="text-[#8b5cf6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[var(--dashboard-text)]">{item.title}</p>
                    <p className="mt-1 text-sm text-[var(--dashboard-text-soft)]">{item.platform}</p>
                    <p className="mt-2 text-sm text-[var(--dashboard-text-muted)]">{item.slot}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <article id="content-trend" className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Audience trend
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Views and expected baseline
              </h3>
            </div>
            <Users size={18} className="text-[#ef4444]" />
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.trend} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
                <defs>
                  <linearGradient id="content-audience-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.24} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <YAxis axisLine={false} tickLine={false} tick={chartTick} width={56} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Area type="monotone" dataKey="target" stroke="#fca5a5" strokeWidth={2} fillOpacity={0} isAnimationActive={false} />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fill="url(#content-audience-fill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="dashboard-surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
                Format mix
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--dashboard-text)]">
                Performance by content format
              </h3>
            </div>
            <MonitorPlay size={18} className="text-[#8b5cf6]" />
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={formatMix} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--dashboard-border)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={chartTick} />
                <YAxis axisLine={false} tickLine={false} tick={chartTick} width={56} />
                <Tooltip contentStyle={tooltipContentStyle} />
                <Bar dataKey="views" radius={[10, 10, 0, 0]} isAnimationActive={false}>
                  {formatMix.map((item) => (
                    <Cell key={item.label} fill={item.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-3">
            {snapshot.metrics.map((metric) => (
              <div key={metric.label} className="flex items-center justify-between text-sm">
                <span className="text-[var(--dashboard-text-soft)]">{metric.label}</span>
                <span className="font-semibold text-[var(--dashboard-text)]">
                  {metric.format === 'currency'
                    ? formatCompactCurrency(metric.value)
                    : formatMetricValue(metric.value, metric.format)}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
