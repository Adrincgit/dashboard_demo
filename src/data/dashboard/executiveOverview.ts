export type RangeKey = '7D' | '30D' | '90D';

export interface KpiMetric {
  label: string;
  value: string;
  delta: string;
  tone: 'positive' | 'warning' | 'neutral';
}

export interface TrendPoint {
  label: string;
  revenue: number;
  operatingMargin: number;
}

export interface RegionPoint {
  name: string;
  revenue: number;
  pipeline: number;
}

export interface InsightItem {
  title: string;
  detail: string;
  tone: 'positive' | 'warning' | 'neutral';
}

export interface AccountRow {
  name: string;
  segment: string;
  health: string;
  revenue: string;
}

export interface OverviewSnapshot {
  metrics: KpiMetric[];
  trend: TrendPoint[];
  regions: RegionPoint[];
  insights: InsightItem[];
}

export const executiveOverviewSnapshots: Record<RangeKey, OverviewSnapshot> = {
  '7D': {
    metrics: [
      { label: 'Net Revenue', value: '$2.84M', delta: '+8.4%', tone: 'positive' },
      { label: 'Operating Margin', value: '22.6%', delta: '+1.9 pts', tone: 'positive' },
      { label: 'Pipeline Coverage', value: '3.4x', delta: '+0.3x', tone: 'positive' },
      { label: 'Risk Exposure', value: '11.8%', delta: '-2.1 pts', tone: 'warning' },
    ],
    trend: [
      { label: 'Mon', revenue: 310, operatingMargin: 18 },
      { label: 'Tue', revenue: 352, operatingMargin: 19 },
      { label: 'Wed', revenue: 338, operatingMargin: 21 },
      { label: 'Thu', revenue: 401, operatingMargin: 23 },
      { label: 'Fri', revenue: 428, operatingMargin: 24 },
      { label: 'Sat', revenue: 392, operatingMargin: 22 },
      { label: 'Sun', revenue: 446, operatingMargin: 25 },
    ],
    regions: [
      { name: 'North America', revenue: 1.18, pipeline: 0.92 },
      { name: 'Europe', revenue: 0.74, pipeline: 0.58 },
      { name: 'LATAM', revenue: 0.49, pipeline: 0.43 },
      { name: 'APAC', revenue: 0.43, pipeline: 0.39 },
    ],
    insights: [
      {
        title: 'Commercial efficiency recovered after Tuesday dip',
        detail: 'Lead-to-close velocity improved 14% once enterprise deals re-entered the pipeline.',
        tone: 'positive',
      },
      {
        title: 'APAC margin remains under target',
        detail: 'Discounting pressure is still compressing contribution margin in two high-volume accounts.',
        tone: 'warning',
      },
      {
        title: 'Support saturation is trending down',
        detail: 'Ticket backlog fell below the operating threshold for the first time in three weeks.',
        tone: 'neutral',
      },
    ],
  },
  '30D': {
    metrics: [
      { label: 'Net Revenue', value: '$11.7M', delta: '+12.1%', tone: 'positive' },
      { label: 'Operating Margin', value: '24.1%', delta: '+2.7 pts', tone: 'positive' },
      { label: 'Pipeline Coverage', value: '3.1x', delta: '+0.4x', tone: 'positive' },
      { label: 'Risk Exposure', value: '13.6%', delta: '-1.3 pts', tone: 'warning' },
    ],
    trend: [
      { label: 'W1', revenue: 2.6, operatingMargin: 20 },
      { label: 'W2', revenue: 2.9, operatingMargin: 21 },
      { label: 'W3', revenue: 3.1, operatingMargin: 23 },
      { label: 'W4', revenue: 3.4, operatingMargin: 24 },
    ],
    regions: [
      { name: 'North America', revenue: 4.82, pipeline: 3.1 },
      { name: 'Europe', revenue: 2.84, pipeline: 2.01 },
      { name: 'LATAM', revenue: 2.15, pipeline: 1.58 },
      { name: 'APAC', revenue: 1.89, pipeline: 1.24 },
    ],
    insights: [
      {
        title: 'North America is driving the acceleration curve',
        detail: 'Enterprise renewals and upsells are responsible for 41% of total month growth.',
        tone: 'positive',
      },
      {
        title: 'LATAM pipeline is healthy but close rate softened',
        detail: 'Additional enablement may be needed for multi-stakeholder opportunities above $120k.',
        tone: 'warning',
      },
      {
        title: 'Cash conversion improved month over month',
        detail: 'Collections landed 9 days faster than the prior operating cycle.',
        tone: 'neutral',
      },
    ],
  },
  '90D': {
    metrics: [
      { label: 'Net Revenue', value: '$33.2M', delta: '+16.8%', tone: 'positive' },
      { label: 'Operating Margin', value: '25.3%', delta: '+3.8 pts', tone: 'positive' },
      { label: 'Pipeline Coverage', value: '2.9x', delta: '+0.5x', tone: 'positive' },
      { label: 'Risk Exposure', value: '14.4%', delta: '-3.4 pts', tone: 'warning' },
    ],
    trend: [
      { label: 'Jan', revenue: 9.8, operatingMargin: 21 },
      { label: 'Feb', revenue: 10.7, operatingMargin: 23 },
      { label: 'Mar', revenue: 12.7, operatingMargin: 25 },
    ],
    regions: [
      { name: 'North America', revenue: 13.6, pipeline: 8.7 },
      { name: 'Europe', revenue: 8.2, pipeline: 5.8 },
      { name: 'LATAM', revenue: 5.9, pipeline: 4.1 },
      { name: 'APAC', revenue: 5.5, pipeline: 3.7 },
    ],
    insights: [
      {
        title: 'Margin expansion is holding despite growth',
        detail: 'Operational discipline has kept service costs flat while revenue scaled double digits.',
        tone: 'positive',
      },
      {
        title: 'Renewal risk is concentrated in six accounts',
        detail: 'Two customer clusters now represent most of the exposure heading into next quarter.',
        tone: 'warning',
      },
      {
        title: 'Forecast confidence increased across three quarters',
        detail: 'Variance between plan and actuals narrowed to the best range recorded this year.',
        tone: 'neutral',
      },
    ],
  },
};

export const activeDashboardNav = [
  {
    label: 'Executive Overview',
    description: 'Connected executive view across revenue, margin and risk.',
  },
];

export const suiteBlueprint = [
  'Sales Analytics',
  'Marketing Analytics',
  'E-commerce Intelligence',
  'Content Performance',
  'Financial Insights',
  'Customer Insights',
  'Operations Metrics',
  'AI Predictions',
];

export const accountRows: AccountRow[] = [
  { name: 'Helix Dynamics', segment: 'Enterprise', health: 'Stable', revenue: '$1.42M' },
  { name: 'Northstar Retail', segment: 'Mid-market', health: 'Watchlist', revenue: '$960K' },
  { name: 'Aurelia Health', segment: 'Enterprise', health: 'Expansion', revenue: '$1.12M' },
  { name: 'Vertex Commerce', segment: 'Strategic', health: 'Stable', revenue: '$1.86M' },
];

export const defaultFilters = ['Global', 'North America', 'Enterprise', 'Revenue Lens'];
