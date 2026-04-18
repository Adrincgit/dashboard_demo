export type RangeKey = '7D' | '30D' | '90D';
export type RegionKey = 'global' | 'north-america' | 'latam' | 'europe';
export type SegmentKey = 'all' | 'enterprise' | 'mid-market' | 'smb';
export type IndustryKey = 'all' | 'retail' | 'saas' | 'logistics';
export type DashboardModuleKey =
  | 'executive-overview'
  | 'sales-analytics'
  | 'marketing-analytics'
  | 'financial-insights'
  | 'inventory-metrics'
  | 'content-performance'
  | 'operations-metrics'
  | 'territorial-intelligence';

export interface FilterState {
  range: RangeKey;
  region: RegionKey;
  segment: SegmentKey;
  industry: IndustryKey;
}

export interface FilterOption<T extends string> {
  label: string;
  value: T;
}

export interface DashboardNavItem {
  key: DashboardModuleKey;
  label: string;
  description: string;
  href: string;
}

export interface DashboardNavGroup {
  group: string;
  items: DashboardNavItem[];
}

export interface KpiMetric {
  label: string;
  value: number;
  delta: number;
  format: 'currency' | 'number' | 'percent';
  note: string;
}

export interface TrendPoint {
  label: string;
  revenue: number;
  target: number;
}

export interface FunnelPoint {
  stage: string;
  value: number;
  fill: string;
}

export interface GoalPoint {
  label: string;
  value: number;
  fill: string;
}

export interface PerformerRow {
  name: string;
  amount: number;
  quota: number;
  initials: string;
}

export interface CategoryPoint {
  label: string;
  value: number;
  fill: string;
}

export interface SummaryItem {
  label: string;
  value: string;
  icon: 'briefcase' | 'target' | 'trophy' | 'brain' | 'wallet' | 'package' | 'alert';
}

export interface DashboardSnapshot {
  title: string;
  subtitle: string;
  accentLabel: string;
  bannerGradient: string;
  metrics: KpiMetric[];
  trend: TrendPoint[];
  funnel: FunnelPoint[];
  goals: GoalPoint[];
  performers: PerformerRow[];
  categories: CategoryPoint[];
  summary: {
    title: string;
    subtitle: string;
    items: SummaryItem[];
  };
  trendPanel: {
    title: string;
    subtitle: string;
    tag: string;
    accentColor: string;
    targetColor: string;
  };
  funnelPanel: {
    title: string;
    subtitle: string;
  };
  goalsPanel: {
    title: string;
    subtitle: string;
  };
  performersPanel: {
    title: string;
    subtitle: string;
  };
  categoryPanel: {
    title: string;
    subtitle: string;
  };
  distributionPanel: {
    title: string;
    subtitle: string;
  };
}

interface DashboardDefinition {
  title: string;
  subtitle: string;
  bannerGradient: string;
  accentTag: string;
  metrics: KpiMetric[];
  trendSeries: Record<RangeKey, TrendPoint[]>;
  funnel: Array<Omit<FunnelPoint, 'fill'>>;
  goals: GoalPoint[];
  performers: PerformerRow[];
  categories: CategoryPoint[];
  summary: {
    title: string;
    subtitle: string;
    builders: Array<{
      label: string;
      icon: SummaryItem['icon'];
      getValue: (context: DashboardSnapshotContext) => string;
    }>;
  };
  trendPanel: DashboardSnapshot['trendPanel'];
  funnelPanel: DashboardSnapshot['funnelPanel'];
  goalsPanel: DashboardSnapshot['goalsPanel'];
  performersPanel: DashboardSnapshot['performersPanel'];
  categoryPanel: DashboardSnapshot['categoryPanel'];
  distributionPanel: DashboardSnapshot['distributionPanel'];
}

interface DashboardSnapshotContext {
  metrics: KpiMetric[];
  funnel: FunnelPoint[];
  performers: PerformerRow[];
  filters: FilterState;
}

const funnelPalette = ['#2f6bff', '#1dbf85', '#f59e0b', '#7c5cff', '#243b6b'];

const dashboardDefinitions: Record<DashboardModuleKey, DashboardDefinition> = {
  'executive-overview': {
    title: 'Resumen Ejecutivo',
    subtitle:
      'Resumen general del rendimiento comercial con narrativa clara para decision ejecutiva.',
    bannerGradient: 'linear-gradient(90deg, #2f6bff 0%, #243b6b 100%)',
    accentTag: 'Vista ejecutiva',
    metrics: [
      { label: 'Ingresos', value: 1250000, delta: 12.5, format: 'currency', note: 'Este mes' },
      { label: 'Clientes', value: 342, delta: 8.2, format: 'number', note: 'Activos' },
      { label: 'Ventas', value: 1850, delta: 15.3, format: 'number', note: 'Transacciones' },
      { label: 'Ticket Prom.', value: 676, delta: 3.8, format: 'currency', note: 'Por venta' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 58, target: 52 },
        { label: 'Mar', revenue: 64, target: 55 },
        { label: 'Mie', revenue: 61, target: 56 },
        { label: 'Jue', revenue: 72, target: 60 },
        { label: 'Vie', revenue: 79, target: 65 },
        { label: 'Sab', revenue: 75, target: 67 },
        { label: 'Dom', revenue: 77, target: 69 },
      ],
      '30D': [
        { label: 'Ene', revenue: 95, target: 92 },
        { label: 'Feb', revenue: 105, target: 98 },
        { label: 'Mar', revenue: 98, target: 100 },
        { label: 'Abr', revenue: 120, target: 112 },
        { label: 'May', revenue: 135, target: 124 },
        { label: 'Jun', revenue: 126, target: 122 },
      ],
      '90D': [
        { label: 'Q1', revenue: 280, target: 260 },
        { label: 'Q2', revenue: 304, target: 282 },
        { label: 'Q3', revenue: 336, target: 310 },
        { label: 'Q4', revenue: 358, target: 330 },
      ],
    },
    funnel: [
      { stage: 'Leads', value: 1200 },
      { stage: 'Qualified', value: 850 },
      { stage: 'Discovery', value: 420 },
      { stage: 'Proposal', value: 190 },
      { stage: 'Closed Won', value: 95 },
    ],
    goals: [
      { label: 'Ventas', value: 78, fill: '#2f6bff' },
      { label: 'Clientes', value: 92, fill: '#0f172a' },
      { label: 'Ingresos', value: 65, fill: '#1dbf85' },
    ],
    performers: [
      { name: 'Maria Garcia', amount: 452000, quota: 500000, initials: 'MG' },
      { name: 'Carlos Lopez', amount: 385000, quota: 470000, initials: 'CL' },
      { name: 'Ana Martinez', amount: 321000, quota: 430000, initials: 'AM' },
      { name: 'Pedro Sanchez', amount: 289000, quota: 410000, initials: 'PS' },
      { name: 'Laura Torres', amount: 253000, quota: 390000, initials: 'LT' },
    ],
    categories: [
      { label: 'Norteamerica', value: 45, fill: '#2f6bff' },
      { label: 'LATAM', value: 25, fill: '#1dbf85' },
      { label: 'Europe', value: 18, fill: '#f59e0b' },
      { label: 'Otros', value: 12, fill: '#7c5cff' },
    ],
    summary: {
      title: 'Resumen rapido',
      subtitle: 'Lectura compacta para liderazgo.',
      builders: [
        {
          label: 'Pipeline activo',
          icon: 'briefcase',
          getValue: ({ funnel }) => formatNumber(funnel[0]?.value ?? 0),
        },
        {
          label: 'Win rate',
          icon: 'target',
          getValue: ({ funnel }) => `${calculateWinRate(funnel)}%`,
        },
        {
          label: 'Top performer',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Best signal',
          icon: 'brain',
          getValue: ({ filters }) =>
            filters.industry === 'saas' ? 'Expansion motion' : 'Revenue stability',
        },
      ],
    },
    trendPanel: {
      title: 'Tendencia de ingresos',
      subtitle: 'Comparativo entre revenue real y meta esperada.',
      tag: 'Vista general',
      accentColor: '#2f6bff',
      targetColor: '#9aa9c0',
    },
    funnelPanel: {
      title: 'Pipeline de ventas',
      subtitle: 'Etapas principales del embudo comercial.',
    },
    goalsPanel: {
      title: 'Metas del periodo',
      subtitle: 'Cumplimiento de objetivos clave.',
    },
    performersPanel: {
      title: 'Top performers',
      subtitle: 'Ranking comercial segun revenue generado.',
    },
    categoryPanel: {
      title: 'Mix por unidad',
      subtitle: 'Distribucion del negocio por region o segmento dominante.',
    },
    distributionPanel: {
      title: 'Distribucion',
      subtitle: 'Lectura rapida del mix actual.',
    },
  },
  'sales-analytics': {
    title: 'Analitica Comercial',
    subtitle: 'Lectura comercial enfocada en conversion, pipeline y productividad del equipo.',
    bannerGradient: 'linear-gradient(90deg, #315dff 0%, #1f2f63 100%)',
    accentTag: 'Performance comercial',
    metrics: [
      { label: 'Revenue', value: 1840000, delta: 14.1, format: 'currency', note: 'Bookeado' },
      { label: 'SQL', value: 684, delta: 10.4, format: 'number', note: 'Oportunidades activas' },
      { label: 'Win Rate', value: 32.6, delta: 2.3, format: 'percent', note: 'Promedio del equipo' },
      { label: 'Quota Att.', value: 88.4, delta: 4.6, format: 'percent', note: 'Vs objetivo' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 74, target: 68 },
        { label: 'Mar', revenue: 82, target: 70 },
        { label: 'Mie', revenue: 79, target: 71 },
        { label: 'Jue', revenue: 91, target: 76 },
        { label: 'Vie', revenue: 98, target: 81 },
        { label: 'Sab', revenue: 88, target: 82 },
        { label: 'Dom', revenue: 90, target: 83 },
      ],
      '30D': [
        { label: 'Ene', revenue: 122, target: 112 },
        { label: 'Feb', revenue: 136, target: 118 },
        { label: 'Mar', revenue: 132, target: 124 },
        { label: 'Abr', revenue: 154, target: 137 },
        { label: 'May', revenue: 166, target: 149 },
        { label: 'Jun', revenue: 172, target: 156 },
      ],
      '90D': [
        { label: 'Q1', revenue: 345, target: 320 },
        { label: 'Q2', revenue: 382, target: 344 },
        { label: 'Q3', revenue: 418, target: 372 },
        { label: 'Q4', revenue: 456, target: 401 },
      ],
    },
    funnel: [
      { stage: 'Leads', value: 1680 },
      { stage: 'MQL', value: 1120 },
      { stage: 'SQL', value: 684 },
      { stage: 'Proposal', value: 284 },
      { stage: 'Won', value: 124 },
    ],
    goals: [
      { label: 'Quota', value: 88, fill: '#315dff' },
      { label: 'Coverage', value: 76, fill: '#1dbf85' },
      { label: 'Velocity', value: 69, fill: '#0f172a' },
    ],
    performers: [
      { name: 'Diego Navarro', amount: 584000, quota: 640000, initials: 'DN' },
      { name: 'Maria Garcia', amount: 541000, quota: 610000, initials: 'MG' },
      { name: 'Camila Ortiz', amount: 476000, quota: 560000, initials: 'CO' },
      { name: 'Daniel Brooks', amount: 429000, quota: 520000, initials: 'DB' },
      { name: 'Pablo Reyes', amount: 384000, quota: 490000, initials: 'PR' },
    ],
    categories: [
      { label: 'Outbound', value: 38, fill: '#315dff' },
      { label: 'Inbound', value: 31, fill: '#1dbf85' },
      { label: 'Partners', value: 18, fill: '#f59e0b' },
      { label: 'Expansion', value: 13, fill: '#7c5cff' },
    ],
    summary: {
      title: 'Resumen comercial',
      subtitle: 'Senales rapidas para direccion de ventas.',
      builders: [
        {
          label: 'Pipeline coverage',
          icon: 'briefcase',
          getValue: ({ funnel, performers }) =>
            `${roundTo((funnel[0]?.value ?? 0) / Math.max(1, performers.length * 130), 1)}x`,
        },
        {
          label: 'Win rate',
          icon: 'target',
          getValue: ({ funnel }) => `${calculateWinRate(funnel)}%`,
        },
        {
          label: 'Rep lider',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Riesgo actual',
          icon: 'alert',
          getValue: ({ filters }) => (filters.segment === 'smb' ? 'Low deal size' : 'Late-stage slippage'),
        },
      ],
    },
    trendPanel: {
      title: 'Revenue vs target',
      subtitle: 'Seguimiento del ritmo comercial y la meta del equipo.',
      tag: 'Ventas',
      accentColor: '#315dff',
      targetColor: '#8fa4d8',
    },
    funnelPanel: {
      title: 'Funnel comercial',
      subtitle: 'Conversion por etapa y calidad del pipeline.',
    },
    goalsPanel: {
      title: 'Objetivos del equipo',
      subtitle: 'Cobertura, cuota y velocidad de cierre.',
    },
    performersPanel: {
      title: 'Ranking comercial',
      subtitle: 'Representantes ordenados por revenue ganado.',
    },
    categoryPanel: {
      title: 'Revenue por canal',
      subtitle: 'Mix de adquisicion y expansion comercial.',
    },
    distributionPanel: {
      title: 'Mix de deals',
      subtitle: 'Participacion relativa de cada origen de oportunidad.',
    },
  },
  'marketing-analytics': {
    title: 'Analitica de Marketing',
    subtitle: 'Lectura de adquisicion con foco en eficiencia, canal mix y retorno sobre inversion.',
    bannerGradient: 'linear-gradient(90deg, #7c3aed 0%, #312e81 100%)',
    accentTag: 'Acquisition lab',
    metrics: [
      { label: 'Media Spend', value: 486000, delta: 7.4, format: 'currency', note: 'Periodo activo' },
      { label: 'Qualified Leads', value: 12840, delta: 13.6, format: 'number', note: 'MQL generados' },
      { label: 'CAC', value: 182, delta: -4.1, format: 'currency', note: 'Costo por adquisicion' },
      { label: 'ROAS', value: 4.8, delta: 0.9, format: 'percent', note: 'Retorno sobre gasto' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 68, target: 52 },
        { label: 'Mar', revenue: 74, target: 58 },
        { label: 'Mie', revenue: 71, target: 56 },
        { label: 'Jue', revenue: 83, target: 63 },
        { label: 'Vie', revenue: 89, target: 66 },
        { label: 'Sab', revenue: 78, target: 61 },
        { label: 'Dom', revenue: 80, target: 62 },
      ],
      '30D': [
        { label: 'Jan', revenue: 112, target: 96 },
        { label: 'Feb', revenue: 124, target: 102 },
        { label: 'Mar', revenue: 132, target: 108 },
        { label: 'Apr', revenue: 146, target: 118 },
        { label: 'May', revenue: 153, target: 124 },
        { label: 'Jun', revenue: 162, target: 129 },
      ],
      '90D': [
        { label: 'Q1', revenue: 318, target: 282 },
        { label: 'Q2', revenue: 342, target: 296 },
        { label: 'Q3', revenue: 378, target: 318 },
        { label: 'Q4', revenue: 411, target: 336 },
      ],
    },
    funnel: [
      { stage: 'Impressions', value: 5200 },
      { stage: 'Clicks', value: 1840 },
      { stage: 'Visits', value: 1120 },
      { stage: 'Trials', value: 348 },
      { stage: 'Paid', value: 146 },
    ],
    goals: [
      { label: 'ROAS', value: 82, fill: '#7c3aed' },
      { label: 'CTR', value: 67, fill: '#ec4899' },
      { label: 'CVR', value: 58, fill: '#f59e0b' },
    ],
    performers: [
      { name: 'Paid Search', amount: 286000, quota: 320000, initials: 'PS' },
      { name: 'LinkedIn ABM', amount: 214000, quota: 265000, initials: 'LI' },
      { name: 'Lifecycle Email', amount: 176000, quota: 210000, initials: 'LE' },
      { name: 'Organic Content', amount: 154000, quota: 188000, initials: 'OC' },
      { name: 'Partner Co-Marketing', amount: 132000, quota: 172000, initials: 'PC' },
    ],
    categories: [
      { label: 'Busqueda', value: 34, fill: '#7c3aed' },
      { label: 'Social', value: 24, fill: '#ec4899' },
      { label: 'Email', value: 18, fill: '#f59e0b' },
      { label: 'Partners', value: 14, fill: '#06b6d4' },
      { label: 'Organico', value: 10, fill: '#10b981' },
    ],
    summary: {
      title: 'Resumen de crecimiento',
      subtitle: 'Lectura compacta para direccion de marketing.',
      builders: [
        {
          label: 'Attribution winner',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Efficiency signal',
          icon: 'brain',
          getValue: ({ filters }) => (filters.industry === 'saas' ? 'Paid search scale' : 'Lifecycle lift'),
        },
        {
          label: 'Conversion pulse',
          icon: 'target',
          getValue: ({ funnel }) => `${calculateWinRate(funnel)}%`,
        },
        {
          label: 'Spend risk',
          icon: 'alert',
          getValue: ({ filters }) => (filters.region === 'latam' ? 'Creative fatigue' : 'Auction pressure'),
        },
      ],
    },
    trendPanel: {
      title: 'Attributed revenue',
      subtitle: 'Retorno atribuido frente a referencia objetivo.',
      tag: 'Marketing',
      accentColor: '#7c3aed',
      targetColor: '#c4b5fd',
    },
    funnelPanel: {
      title: 'Acquisition funnel',
      subtitle: 'Progresion desde awareness hasta paid conversion.',
    },
    goalsPanel: {
      title: 'Efficiency targets',
      subtitle: 'ROAS, CTR y conversion rate por mix actual.',
    },
    performersPanel: {
      title: 'Top channels',
      subtitle: 'Canales con mayor revenue atribuido.',
    },
    categoryPanel: {
      title: 'Channel mix',
      subtitle: 'Distribucion relativa del gasto y del retorno.',
    },
    distributionPanel: {
      title: 'Performance mix',
      subtitle: 'Balance actual de adquisicion por fuente.',
    },
  },
  'financial-insights': {
    title: 'Perspectiva Financiera',
    subtitle: 'Salud financiera con foco en cash flow, margen y eficiencia del gasto.',
    bannerGradient: 'linear-gradient(90deg, #0d8d68 0%, #0a5d55 100%)',
    accentTag: 'Salud financiera',
    metrics: [
      { label: 'Balance', value: 2860000, delta: 9.8, format: 'currency', note: 'Caja consolidada' },
      { label: 'Ingresos', value: 642000, delta: 11.2, format: 'currency', note: 'Mensual' },
      { label: 'Margen', value: 27.8, delta: 1.7, format: 'percent', note: 'Contribucion' },
      { label: 'Burn Rate', value: 182000, delta: -2.1, format: 'currency', note: 'Mensual' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 62, target: 58 },
        { label: 'Mar', revenue: 65, target: 59 },
        { label: 'Mie', revenue: 66, target: 61 },
        { label: 'Jue', revenue: 69, target: 63 },
        { label: 'Vie', revenue: 73, target: 66 },
        { label: 'Sab', revenue: 71, target: 67 },
        { label: 'Dom', revenue: 74, target: 69 },
      ],
      '30D': [
        { label: 'Ene', revenue: 88, target: 84 },
        { label: 'Feb', revenue: 94, target: 87 },
        { label: 'Mar', revenue: 92, target: 90 },
        { label: 'Abr', revenue: 101, target: 94 },
        { label: 'May', revenue: 108, target: 96 },
        { label: 'Jun', revenue: 114, target: 99 },
      ],
      '90D': [
        { label: 'Q1', revenue: 248, target: 232 },
        { label: 'Q2', revenue: 271, target: 246 },
        { label: 'Q3', revenue: 296, target: 262 },
        { label: 'Q4', revenue: 318, target: 280 },
      ],
    },
    funnel: [
      { stage: 'Revenue', value: 640 },
      { stage: 'Gross Profit', value: 412 },
      { stage: 'Operating Margin', value: 264 },
      { stage: 'EBITDA', value: 182 },
      { stage: 'Free Cash', value: 128 },
    ],
    goals: [
      { label: 'Liquidity', value: 81, fill: '#0d8d68' },
      { label: 'Budget', value: 74, fill: '#315dff' },
      { label: 'Cash Flow', value: 69, fill: '#0f172a' },
    ],
    performers: [
      { name: 'Core Operations', amount: 420000, quota: 450000, initials: 'CO' },
      { name: 'Growth Programs', amount: 318000, quota: 350000, initials: 'GP' },
      { name: 'Platform Spend', amount: 226000, quota: 260000, initials: 'PS' },
      { name: 'People Ops', amount: 188000, quota: 215000, initials: 'PO' },
      { name: 'Reserve Buffer', amount: 142000, quota: 180000, initials: 'RB' },
    ],
    categories: [
      { label: 'Core Ops', value: 34, fill: '#0d8d68' },
      { label: 'Growth', value: 27, fill: '#315dff' },
      { label: 'People', value: 18, fill: '#f59e0b' },
      { label: 'Infra', value: 12, fill: '#7c5cff' },
      { label: 'Reserve', value: 9, fill: '#ef4444' },
    ],
    summary: {
      title: 'Resumen financiero',
      subtitle: 'Lectura de liquidez y riesgo para liderazgo.',
      builders: [
        {
          label: 'Runway',
          icon: 'wallet',
          getValue: ({ metrics }) => `${Math.max(8, Math.round((metrics[0]?.value ?? 0) / 238000))} meses`,
        },
        {
          label: 'Burn status',
          icon: 'brain',
          getValue: ({ filters }) => (filters.region === 'north-america' ? 'Above plan' : 'Controlled'),
        },
        {
          label: 'Mayor linea',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Budget risk',
          icon: 'alert',
          getValue: ({ filters }) => (filters.industry === 'logistics' ? 'Fuel exposure' : 'Hiring pace'),
        },
      ],
    },
    trendPanel: {
      title: 'Cash flow trajectory',
      subtitle: 'Evolucion de ingreso operativo frente a referencia planificada.',
      tag: 'Finanzas',
      accentColor: '#0d8d68',
      targetColor: '#8fa4d8',
    },
    funnelPanel: {
      title: 'Capital waterfall',
      subtitle: 'Lectura compacta de conversion de revenue a caja libre.',
    },
    goalsPanel: {
      title: 'Objetivos financieros',
      subtitle: 'Liquidez, presupuesto y disciplina operativa.',
    },
    performersPanel: {
      title: 'Allocation ranking',
      subtitle: 'Lineas presupuestales con mayor impacto actual.',
    },
    categoryPanel: {
      title: 'Breakdown de gasto',
      subtitle: 'Participacion relativa de cada frente de inversion.',
    },
    distributionPanel: {
      title: 'Mix de presupuesto',
      subtitle: 'Composicion actual de uso del capital.',
    },
  },
  'inventory-metrics': {
    title: 'Inteligencia de Inventario',
    subtitle: 'Estado operativo de stock, movimientos y alertas de disponibilidad.',
    bannerGradient: 'linear-gradient(90deg, #3056d6 0%, #19274f 100%)',
    accentTag: 'Control operativo',
    metrics: [
      { label: 'Productos', value: 1247, delta: 5.2, format: 'number', note: 'Catalogo activo' },
      { label: 'Valor Inventario', value: 2456890, delta: 12.8, format: 'currency', note: 'Valor total' },
      { label: 'Alertas', value: 23, delta: -3.0, format: 'number', note: 'Activas' },
      { label: 'Movimientos', value: 156, delta: 12.0, format: 'number', note: 'Hoy' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 64, target: 61 },
        { label: 'Mar', revenue: 68, target: 63 },
        { label: 'Mie', revenue: 71, target: 64 },
        { label: 'Jue', revenue: 67, target: 65 },
        { label: 'Vie', revenue: 75, target: 69 },
        { label: 'Sab', revenue: 73, target: 70 },
        { label: 'Dom', revenue: 77, target: 72 },
      ],
      '30D': [
        { label: 'Ago', revenue: 180, target: 172 },
        { label: 'Sep', revenue: 201, target: 184 },
        { label: 'Oct', revenue: 221, target: 196 },
        { label: 'Nov', revenue: 210, target: 199 },
        { label: 'Dic', revenue: 232, target: 214 },
        { label: 'Ene', revenue: 246, target: 228 },
      ],
      '90D': [
        { label: 'Q1', revenue: 522, target: 488 },
        { label: 'Q2', revenue: 560, target: 515 },
        { label: 'Q3', revenue: 602, target: 548 },
        { label: 'Q4', revenue: 648, target: 586 },
      ],
    },
    funnel: [
      { stage: 'Stock Total', value: 1247 },
      { stage: 'Disponible', value: 992 },
      { stage: 'Reservado', value: 621 },
      { stage: 'Picking', value: 304 },
      { stage: 'Enviado', value: 166 },
    ],
    goals: [
      { label: 'Fill rate', value: 84, fill: '#3056d6' },
      { label: 'Rotacion', value: 72, fill: '#1dbf85' },
      { label: 'Exactitud', value: 91, fill: '#0f172a' },
    ],
    performers: [
      { name: 'Almacen Central', amount: 561, quota: 620, initials: 'AC' },
      { name: 'Almacen Norte', amount: 349, quota: 420, initials: 'AN' },
      { name: 'Almacen Sur', amount: 224, quota: 300, initials: 'AS' },
      { name: 'Tienda Principal', amount: 113, quota: 180, initials: 'TP' },
      { name: 'Outlet', amount: 86, quota: 140, initials: 'OU' },
    ],
    categories: [
      { label: 'Electronica', value: 23, fill: '#3056d6' },
      { label: 'Alimentos', value: 20, fill: '#1dbf85' },
      { label: 'Textiles', value: 15, fill: '#f59e0b' },
      { label: 'Ferreteria', value: 14, fill: '#7c5cff' },
      { label: 'Oficina', value: 12, fill: '#ef4444' },
      { label: 'Limpieza', value: 10, fill: '#0ea5e9' },
      { label: 'Farmacia', value: 9, fill: '#ec4899' },
      { label: 'Juguetes', value: 8, fill: '#14b8a6' },
    ],
    summary: {
      title: 'Resumen operativo',
      subtitle: 'Senales de disponibilidad y friccion logistica.',
      builders: [
        {
          label: 'Stock critico',
          icon: 'package',
          getValue: ({ metrics }) => `${Math.max(6, Math.round((metrics[0]?.value ?? 0) * 0.036))} SKU`,
        },
        {
          label: 'Alertas activas',
          icon: 'alert',
          getValue: ({ metrics }) => formatNumber(metrics[2]?.value ?? 0),
        },
        {
          label: 'Nodo lider',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Best signal',
          icon: 'brain',
          getValue: ({ filters }) => (filters.region === 'latam' ? 'Healthy turnover' : 'Stable availability'),
        },
      ],
    },
    trendPanel: {
      title: 'Valor del inventario',
      subtitle: 'Seguimiento del valor total y tendencia esperada por periodo.',
      tag: 'Inventario',
      accentColor: '#3056d6',
      targetColor: '#8fa4d8',
    },
    funnelPanel: {
      title: 'Flujo de inventario',
      subtitle: 'Paso de stock a despacho sobre el periodo activo.',
    },
    goalsPanel: {
      title: 'Indicadores operativos',
      subtitle: 'Exactitud, fill rate y rotacion del inventario.',
    },
    performersPanel: {
      title: 'Nodos principales',
      subtitle: 'Sedes con mayor volumen gestionado.',
    },
    categoryPanel: {
      title: 'Productos por categoria',
      subtitle: 'Participacion de las familias con mayor stock.',
    },
    distributionPanel: {
      title: 'Distribucion por almacen',
      subtitle: 'Balance actual por nodo operativo.',
    },
  },
  'content-performance': {
    title: 'Rendimiento de Contenido',
    subtitle: 'Performance editorial y crecimiento de audiencia en una vista tipo media room.',
    bannerGradient: 'linear-gradient(90deg, #ef4444 0%, #8b5cf6 100%)',
    accentTag: 'Media room',
    metrics: [
      { label: 'Views', value: 5730000, delta: 16.8, format: 'number', note: 'Cross-platform' },
      { label: 'Engagement', value: 428000, delta: 11.9, format: 'number', note: 'Interacciones' },
      { label: 'Watch Time', value: 184000, delta: 9.4, format: 'number', note: 'Horas vistas' },
      { label: 'Audience Growth', value: 12.6, delta: 2.7, format: 'percent', note: 'Net growth rate' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Mon', revenue: 72, target: 64 },
        { label: 'Tue', revenue: 79, target: 66 },
        { label: 'Wed', revenue: 77, target: 67 },
        { label: 'Thu', revenue: 88, target: 71 },
        { label: 'Fri', revenue: 94, target: 76 },
        { label: 'Sat', revenue: 98, target: 78 },
        { label: 'Sun', revenue: 92, target: 74 },
      ],
      '30D': [
        { label: 'Jan', revenue: 148, target: 132 },
        { label: 'Feb', revenue: 164, target: 141 },
        { label: 'Mar', revenue: 172, target: 146 },
        { label: 'Apr', revenue: 188, target: 156 },
        { label: 'May', revenue: 196, target: 162 },
        { label: 'Jun', revenue: 208, target: 171 },
      ],
      '90D': [
        { label: 'Q1', revenue: 418, target: 372 },
        { label: 'Q2', revenue: 446, target: 388 },
        { label: 'Q3', revenue: 482, target: 412 },
        { label: 'Q4', revenue: 526, target: 438 },
      ],
    },
    funnel: [
      { stage: 'Impressions', value: 8400 },
      { stage: 'Views', value: 3180 },
      { stage: 'Retention', value: 1760 },
      { stage: 'Shares', value: 624 },
      { stage: 'Subscribers', value: 268 },
    ],
    goals: [
      { label: 'Retention', value: 74, fill: '#ef4444' },
      { label: 'Engagement', value: 69, fill: '#8b5cf6' },
      { label: 'Publishing cadence', value: 91, fill: '#06b6d4' },
    ],
    performers: [
      { name: 'YouTube', amount: 2500000, quota: 2800000, initials: 'YT' },
      { name: 'TikTok', amount: 1800000, quota: 2050000, initials: 'TT' },
      { name: 'Instagram', amount: 980000, quota: 1160000, initials: 'IG' },
      { name: 'Twitch', amount: 450000, quota: 540000, initials: 'TW' },
      { name: 'LinkedIn', amount: 220000, quota: 300000, initials: 'LI' },
    ],
    categories: [
      { label: 'Tutorials', value: 32, fill: '#ef4444' },
      { label: 'Short Clips', value: 24, fill: '#8b5cf6' },
      { label: 'Live Streams', value: 18, fill: '#06b6d4' },
      { label: 'Behind Scenes', value: 14, fill: '#10b981' },
      { label: 'Product Stories', value: 12, fill: '#f59e0b' },
    ],
    summary: {
      title: 'Editorial summary',
      subtitle: 'Senales rapidas de audiencia y publishing.',
      builders: [
        {
          label: 'Top platform',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Audience signal',
          icon: 'brain',
          getValue: ({ filters }) => (filters.segment === 'enterprise' ? 'Long-form lift' : 'Short-form momentum'),
        },
        {
          label: 'Share rate',
          icon: 'target',
          getValue: ({ funnel }) => `${calculateWinRate(funnel)}%`,
        },
        {
          label: 'Publishing risk',
          icon: 'alert',
          getValue: ({ filters }) => (filters.range === '7D' ? 'Cadence volatility' : 'Healthy cadence'),
        },
      ],
    },
    trendPanel: {
      title: 'Audience trajectory',
      subtitle: 'Evolucion de consumo frente a referencia esperada.',
      tag: 'Content',
      accentColor: '#8b5cf6',
      targetColor: '#d8b4fe',
    },
    funnelPanel: {
      title: 'Audience funnel',
      subtitle: 'Paso desde alcance hasta suscripcion.',
    },
    goalsPanel: {
      title: 'Audience health',
      subtitle: 'Retencion, engagement y consistencia editorial.',
    },
    performersPanel: {
      title: 'Platform ranking',
      subtitle: 'Canales con mayor alcance consolidado.',
    },
    categoryPanel: {
      title: 'Format mix',
      subtitle: 'Balance por tipo de contenido.',
    },
    distributionPanel: {
      title: 'Platform split',
      subtitle: 'Participacion por plataforma activa.',
    },
  },
  'operations-metrics': {
    title: 'Centro de Operaciones',
    subtitle: 'Centro de mando para SLA, incidentes y capacidad operativa por region.',
    bannerGradient: 'linear-gradient(90deg, #0f172a 0%, #1d4ed8 100%)',
    accentTag: 'Command center',
    metrics: [
      { label: 'SLA Compliance', value: 94.8, delta: 0.8, format: 'percent', note: 'Cumplimiento mensual' },
      { label: 'Incidents', value: 38, delta: 4.2, format: 'number', note: 'Abiertos' },
      { label: 'Backlog', value: 214, delta: -6.4, format: 'number', note: 'Tickets pendientes' },
      { label: 'Avg Response', value: 42, delta: -3.1, format: 'number', note: 'Minutos promedio' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Mon', revenue: 76, target: 82 },
        { label: 'Tue', revenue: 81, target: 84 },
        { label: 'Wed', revenue: 79, target: 84 },
        { label: 'Thu', revenue: 86, target: 85 },
        { label: 'Fri', revenue: 88, target: 86 },
        { label: 'Sat', revenue: 83, target: 84 },
        { label: 'Sun', revenue: 85, target: 83 },
      ],
      '30D': [
        { label: 'Jan', revenue: 84, target: 88 },
        { label: 'Feb', revenue: 87, target: 89 },
        { label: 'Mar', revenue: 86, target: 90 },
        { label: 'Apr', revenue: 91, target: 91 },
        { label: 'May', revenue: 93, target: 92 },
        { label: 'Jun', revenue: 95, target: 93 },
      ],
      '90D': [
        { label: 'Q1', revenue: 244, target: 258 },
        { label: 'Q2', revenue: 255, target: 264 },
        { label: 'Q3', revenue: 268, target: 269 },
        { label: 'Q4', revenue: 282, target: 274 },
      ],
    },
    funnel: [
      { stage: 'Created', value: 920 },
      { stage: 'Triaged', value: 704 },
      { stage: 'Assigned', value: 512 },
      { stage: 'Resolved', value: 368 },
      { stage: 'Closed', value: 312 },
    ],
    goals: [
      { label: 'SLA', value: 95, fill: '#1d4ed8' },
      { label: 'Capacity', value: 78, fill: '#10b981' },
      { label: 'Automation', value: 63, fill: '#f59e0b' },
    ],
    performers: [
      { name: 'North Ops', amount: 118, quota: 140, initials: 'NO' },
      { name: 'Central Ops', amount: 102, quota: 128, initials: 'CO' },
      { name: 'South Ops', amount: 86, quota: 112, initials: 'SO' },
      { name: 'Field Team', amount: 64, quota: 92, initials: 'FT' },
      { name: 'Night Shift', amount: 42, quota: 68, initials: 'NS' },
    ],
    categories: [
      { label: 'Critical', value: 12, fill: '#ef4444' },
      { label: 'High', value: 24, fill: '#f59e0b' },
      { label: 'Medium', value: 38, fill: '#3b82f6' },
      { label: 'Low', value: 26, fill: '#10b981' },
    ],
    summary: {
      title: 'Ops summary',
      subtitle: 'Senales rapidas del centro de mando.',
      builders: [
        {
          label: 'Service status',
          icon: 'briefcase',
          getValue: ({ metrics }) => `${Math.round(metrics[0]?.value ?? 0)}% within SLA`,
        },
        {
          label: 'Incident risk',
          icon: 'alert',
          getValue: ({ filters }) => (filters.region === 'north-america' ? 'Field saturation' : 'Contained'),
        },
        {
          label: 'Fastest team',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Signal',
          icon: 'brain',
          getValue: ({ filters }) => (filters.industry === 'logistics' ? 'Dispatch pressure' : 'Stable queue'),
        },
      ],
    },
    trendPanel: {
      title: 'SLA trajectory',
      subtitle: 'Cumplimiento operativo frente a referencia objetivo.',
      tag: 'Operations',
      accentColor: '#1d4ed8',
      targetColor: '#93c5fd',
    },
    funnelPanel: {
      title: 'Incident lifecycle',
      subtitle: 'Paso desde creacion hasta cierre.',
    },
    goalsPanel: {
      title: 'Ops targets',
      subtitle: 'Disciplina, capacidad y automatizacion.',
    },
    performersPanel: {
      title: 'Team ranking',
      subtitle: 'Equipos con mayor volumen resuelto.',
    },
    categoryPanel: {
      title: 'Severity mix',
      subtitle: 'Distribucion actual de severidad.',
    },
    distributionPanel: {
      title: 'Regional pressure',
      subtitle: 'Lectura rapida de carga operativa.',
    },
  },
  'territorial-intelligence': {
    title: 'Inteligencia Territorial',
    subtitle: 'Lectura geografica de cobertura, revenue regional y friccion operativa por estado.',
    bannerGradient: 'linear-gradient(90deg, #0f766e 0%, #155eef 58%, #1d4ed8 100%)',
    accentTag: 'Geographic intelligence',
    metrics: [
      { label: 'Cobertura estatal', value: 91.4, delta: 2.1, format: 'percent', note: 'Presencia operativa' },
      { label: 'Ingreso regional', value: 3820000, delta: 11.8, format: 'currency', note: 'Ultimos 30 dias' },
      { label: 'Crecimiento YoY', value: 14.8, delta: 1.6, format: 'percent', note: 'Comparativo anual' },
      { label: 'Riesgo logistico', value: 18.6, delta: -2.4, format: 'percent', note: 'Estados en alerta' },
    ],
    trendSeries: {
      '7D': [
        { label: 'Lun', revenue: 68, target: 62 },
        { label: 'Mar', revenue: 71, target: 64 },
        { label: 'Mie', revenue: 69, target: 65 },
        { label: 'Jue', revenue: 74, target: 66 },
        { label: 'Vie', revenue: 79, target: 69 },
        { label: 'Sab', revenue: 76, target: 68 },
        { label: 'Dom', revenue: 81, target: 70 },
      ],
      '30D': [
        { label: 'Ene', revenue: 126, target: 118 },
        { label: 'Feb', revenue: 132, target: 121 },
        { label: 'Mar', revenue: 138, target: 124 },
        { label: 'Abr', revenue: 151, target: 132 },
        { label: 'May', revenue: 163, target: 140 },
        { label: 'Jun', revenue: 171, target: 146 },
      ],
      '90D': [
        { label: 'Q1', revenue: 372, target: 341 },
        { label: 'Q2', revenue: 404, target: 362 },
        { label: 'Q3', revenue: 438, target: 389 },
        { label: 'Q4', revenue: 466, target: 414 },
      ],
    },
    funnel: [
      { stage: 'Cobertura', value: 32 },
      { stage: 'Corredores', value: 18 },
      { stage: 'Hubs', value: 10 },
      { stage: 'Alertas', value: 6 },
      { stage: 'Criticas', value: 3 },
    ],
    goals: [
      { label: 'Cobertura', value: 91, fill: '#155eef' },
      { label: 'Crecimiento', value: 78, fill: '#0f766e' },
      { label: 'Resiliencia', value: 66, fill: '#f59e0b' },
    ],
    performers: [
      { name: 'Nuevo León', amount: 486000, quota: 530000, initials: 'NL' },
      { name: 'Jalisco', amount: 452000, quota: 500000, initials: 'JA' },
      { name: 'Ciudad de Mexico', amount: 434000, quota: 490000, initials: 'CM' },
      { name: 'Estado de Mexico', amount: 401000, quota: 460000, initials: 'EM' },
      { name: 'Queretaro', amount: 286000, quota: 330000, initials: 'QT' },
    ],
    categories: [
      { label: 'Norte', value: 31, fill: '#155eef' },
      { label: 'Bajio', value: 27, fill: '#0f766e' },
      { label: 'Centro', value: 24, fill: '#7c5cff' },
      { label: 'Sureste', value: 18, fill: '#f59e0b' },
    ],
    summary: {
      title: 'Resumen territorial',
      subtitle: 'Lectura compacta de cobertura y riesgo por estado.',
      builders: [
        {
          label: 'Mejor plaza',
          icon: 'trophy',
          getValue: ({ performers }) => performers[0]?.name ?? 'Sin datos',
        },
        {
          label: 'Cobertura activa',
          icon: 'target',
          getValue: ({ metrics }) => `${Math.round(metrics[0]?.value ?? 0)}%`,
        },
        {
          label: 'Corredor fuerte',
          icon: 'briefcase',
          getValue: ({ filters }) => (filters.industry === 'retail' ? 'Centro-Bajio' : 'Frontera norte'),
        },
        {
          label: 'Senal critica',
          icon: 'alert',
          getValue: ({ filters }) => (filters.segment === 'enterprise' ? 'Capacidad urbana' : 'Cobertura desigual'),
        },
      ],
    },
    trendPanel: {
      title: 'Pulso regional',
      subtitle: 'Comportamiento consolidado frente a referencia esperada.',
      tag: 'Territorio',
      accentColor: '#155eef',
      targetColor: '#7dd3fc',
    },
    funnelPanel: {
      title: 'Cobertura por capas',
      subtitle: 'Estados, corredores, hubs y alertas.',
    },
    goalsPanel: {
      title: 'Objetivos geograficos',
      subtitle: 'Cobertura, crecimiento y resiliencia.',
    },
    performersPanel: {
      title: 'Estados lideres',
      subtitle: 'Plazas con mayor revenue consolidado.',
    },
    categoryPanel: {
      title: 'Mix por corredor',
      subtitle: 'Participacion relativa por macrozona.',
    },
    distributionPanel: {
      title: 'Distribucion nacional',
      subtitle: 'Balance territorial del negocio.',
    },
  },
};

const regionModifiers: Record<RegionKey, { scale: number; delta: number; subtitle: string }> = {
  global: {
    scale: 1,
    delta: 0,
    subtitle: 'Cobertura consolidada para toda la operacion.',
  },
  'north-america': {
    scale: 1.12,
    delta: 1.8,
    subtitle: 'Norteamerica concentra el mejor ritmo y la mayor densidad de actividad.',
  },
  latam: {
    scale: 0.84,
    delta: -0.4,
    subtitle: 'LATAM sostiene volumen con foco en eficiencia y priorizacion de oportunidades.',
  },
  europe: {
    scale: 0.94,
    delta: 0.6,
    subtitle: 'Europe aporta estabilidad y un mix balanceado entre crecimiento y consistencia.',
  },
};

const segmentModifiers: Record<SegmentKey, { scale: number; delta: number }> = {
  all: { scale: 1, delta: 0 },
  enterprise: { scale: 1.15, delta: 1.4 },
  'mid-market': { scale: 0.97, delta: 0.4 },
  smb: { scale: 0.89, delta: -0.5 },
};

const industryModifiers: Record<IndustryKey, { scale: number; delta: number; label: string }> = {
  all: { scale: 1, delta: 0, label: 'Vista general' },
  retail: { scale: 1.08, delta: 0.8, label: 'Retail lens' },
  saas: { scale: 1.13, delta: 1.3, label: 'SaaS lens' },
  logistics: { scale: 0.93, delta: -0.2, label: 'Logistics lens' },
};

export const rangeOptions: FilterOption<RangeKey>[] = [
  { label: 'Ultimos 7 dias', value: '7D' },
  { label: 'Ultimos 30 dias', value: '30D' },
  { label: 'Ultimos 90 dias', value: '90D' },
];

export const regionOptions: FilterOption<RegionKey>[] = [
  { label: 'Global', value: 'global' },
  { label: 'Norteamerica', value: 'north-america' },
  { label: 'LATAM', value: 'latam' },
  { label: 'Europe', value: 'europe' },
];

export const segmentOptions: FilterOption<SegmentKey>[] = [
  { label: 'Todos los segmentos', value: 'all' },
  { label: 'Enterprise', value: 'enterprise' },
  { label: 'Mid-market', value: 'mid-market' },
  { label: 'SMB', value: 'smb' },
];

export const industryOptions: FilterOption<IndustryKey>[] = [
  { label: 'Todas las industrias', value: 'all' },
  { label: 'Retail', value: 'retail' },
  { label: 'SaaS', value: 'saas' },
  { label: 'Logistics', value: 'logistics' },
];

export const dashboardModules: DashboardNavGroup[] = [
  {
    group: 'Demos disponibles',
    items: [
      {
        key: 'executive-overview',
        label: 'Resumen Ejecutivo',
        description: 'Resumen ejecutivo y performance general',
        href: '/',
      },
      {
        key: 'sales-analytics',
        label: 'Analitica Comercial',
        description: 'Metricas comerciales, pipeline y conversion',
        href: '/dashboards/sales-analytics',
      },
      {
        key: 'marketing-analytics',
        label: 'Analitica de Marketing',
        description: 'Adquisicion, eficiencia y performance por canal',
        href: '/dashboards/marketing-analytics',
      },
      {
        key: 'financial-insights',
        label: 'Perspectiva Financiera',
        description: 'Balance, cash flow y salud financiera',
        href: '/dashboards/financial-insights',
      },
      {
        key: 'inventory-metrics',
        label: 'Inteligencia de Inventario',
        description: 'Stock, movimientos y alertas operativas',
        href: '/dashboards/inventory-metrics',
      },
      {
        key: 'content-performance',
        label: 'Rendimiento de Contenido',
        description: 'Audiencia, plataformas y publishing performance',
        href: '/dashboards/content-performance',
      },
      {
        key: 'operations-metrics',
        label: 'Centro de Operaciones',
        description: 'SLA, incidentes y capacidad operativa',
        href: '/dashboards/operations-metrics',
      },
      {
        key: 'territorial-intelligence',
        label: 'Inteligencia Territorial',
        description: 'Mapa de Mexico, cobertura y oportunidad por estado',
        href: '/dashboards/inteligencia-territorial',
      },
    ],
  },
];

const roundTo = (value: number, decimals = 1) => {
  const multiplier = 10 ** decimals;
  return Math.round(value * multiplier) / multiplier;
};

const formatGroupedNumber = (value: number) => {
  const sign = value < 0 ? '-' : '';
  const absolute = Math.abs(value);
  const [integerPart, decimalPart] = absolute.toString().split('.');
  const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}${decimalPart ? `${grouped}.${decimalPart}` : grouped}`;
};

export const formatNumber = (value: number) => formatGroupedNumber(roundTo(value));

const trimTrailingZero = (value: string) => value.replace(/\.0$/, '');

const formatCompactValue = (value: number) => {
  const absolute = Math.abs(value);

  if (absolute >= 1_000_000_000) {
    return `${trimTrailingZero(roundTo(value / 1_000_000_000, 1).toFixed(1))}B`;
  }

  if (absolute >= 1_000_000) {
    return `${trimTrailingZero(roundTo(value / 1_000_000, 1).toFixed(1))}M`;
  }

  if (absolute >= 1_000) {
    return `${trimTrailingZero(roundTo(value / 1_000, 1).toFixed(1))}K`;
  }

  return formatNumber(value);
};

const formatCurrencyValue = (value: number) => {
  const rounded = roundTo(value, Math.abs(value) >= 1000 ? 0 : 1);
  const decimals = Math.abs(value) >= 1000 ? 0 : 1;
  const fixed = rounded.toFixed(decimals);
  return `$${formatGroupedNumber(Number(fixed))}`;
};

const calculateWinRate = (funnel: FunnelPoint[]) => {
  const total = funnel[0]?.value ?? 0;
  const closed = funnel[funnel.length - 1]?.value ?? 0;
  return total ? Math.round((closed / total) * 100) : 0;
};

export const formatMetricValue = (value: number, format: KpiMetric['format']) => {
  if (format === 'currency') {
    return formatCurrencyValue(value);
  }

  if (format === 'percent') {
    return `${roundTo(value)}%`;
  }

  return formatNumber(value);
};

export const formatCompactCurrency = (value: number) => `$${formatCompactValue(value)}`;

export const buildDashboardSnapshot = (
  dashboard: DashboardModuleKey,
  filters: FilterState,
): DashboardSnapshot => {
  const definition = dashboardDefinitions[dashboard];
  const regionModifier = regionModifiers[filters.region];
  const segmentModifier = segmentModifiers[filters.segment];
  const industryModifier = industryModifiers[filters.industry];
  const scale = regionModifier.scale * segmentModifier.scale * industryModifier.scale;
  const deltaShift = regionModifier.delta + segmentModifier.delta + industryModifier.delta;

  const metrics = definition.metrics.map((metric) => ({
    ...metric,
    value: metric.format === 'percent' ? roundTo(metric.value + deltaShift) : Math.round(metric.value * scale),
    delta: roundTo(metric.delta + deltaShift),
  }));

  const funnel = definition.funnel.map((point, index) => ({
    ...point,
    value: Math.max(1, Math.round(point.value * scale * (1 - index * 0.03))),
    fill: funnelPalette[index % funnelPalette.length],
  }));

  const performers = definition.performers.map((performer) => ({
    ...performer,
    amount: Math.round(performer.amount * scale),
    quota: Math.round(performer.quota * scale),
  }));

  const categories = definition.categories.map((category, index) => ({
    ...category,
    value: roundTo(
      Math.max(
        7,
        category.value *
          (index === 0 ? regionModifier.scale : 1) *
          (filters.industry === 'all' ? 1 : index === 1 ? industryModifier.scale : 1),
      ),
    ),
  }));

  const context: DashboardSnapshotContext = {
    metrics,
    funnel,
    performers,
    filters,
  };

  return {
    title: definition.title,
    subtitle: `${definition.subtitle} ${regionModifier.subtitle}`,
    accentLabel: `${rangeOptions.find((item) => item.value === filters.range)?.label ?? 'Ultimos 30 dias'} - ${definition.accentTag} - ${industryModifier.label}`,
    bannerGradient: definition.bannerGradient,
    metrics,
    trend: definition.trendSeries[filters.range].map((point) => ({
      ...point,
      revenue: roundTo(point.revenue * scale),
      target: roundTo(point.target * (regionModifier.scale * industryModifier.scale)),
    })),
    funnel,
    goals: definition.goals.map((goal, index) => ({
      ...goal,
      value: Math.min(99, Math.max(45, roundTo(goal.value + deltaShift + index))),
    })),
    performers,
    categories,
    summary: {
      title: definition.summary.title,
      subtitle: definition.summary.subtitle,
      items: definition.summary.builders.map((builder) => ({
        label: builder.label,
        icon: builder.icon,
        value: builder.getValue(context),
      })),
    },
    trendPanel: definition.trendPanel,
    funnelPanel: definition.funnelPanel,
    goalsPanel: definition.goalsPanel,
    performersPanel: definition.performersPanel,
    categoryPanel: definition.categoryPanel,
    distributionPanel: definition.distributionPanel,
  };
};
