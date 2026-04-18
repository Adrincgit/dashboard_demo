import { useMemo, useState } from 'react';
import {
  buildDashboardSnapshot,
  type DashboardModuleKey,
  type FilterState,
} from '@/data/dashboard/dashboardSuite';
import DashboardShell from '@/components/dashboard/shell/DashboardShell';
import ExecutiveOverviewCanvas from '@/components/dashboard/views/ExecutiveOverviewCanvas';
import SalesAnalyticsCanvas from '@/components/dashboard/views/SalesAnalyticsCanvas';
import MarketingAnalyticsCanvas from '@/components/dashboard/views/MarketingAnalyticsCanvas';
import FinancialInsightsCanvas from '@/components/dashboard/views/FinancialInsightsCanvas';
import InventoryMetricsCanvas from '@/components/dashboard/views/InventoryMetricsCanvas';
import ContentPerformanceCanvas from '@/components/dashboard/views/ContentPerformanceCanvas';
import OperationsMetricsCanvas from '@/components/dashboard/views/OperationsMetricsCanvas';
import TerritorialIntelligenceCanvas from '@/components/dashboard/views/TerritorialIntelligenceCanvas';

interface DashboardSuiteAppProps {
  currentDashboard: DashboardModuleKey;
}

interface DashboardCanvasProps {
  snapshot: ReturnType<typeof buildDashboardSnapshot>;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const dashboardViewRegistry: Record<
  DashboardModuleKey,
  (props: DashboardCanvasProps) => JSX.Element
> = {
  'executive-overview': ExecutiveOverviewCanvas,
  'sales-analytics': SalesAnalyticsCanvas,
  'marketing-analytics': MarketingAnalyticsCanvas,
  'financial-insights': FinancialInsightsCanvas,
  'inventory-metrics': InventoryMetricsCanvas,
  'content-performance': ContentPerformanceCanvas,
  'operations-metrics': OperationsMetricsCanvas,
  'territorial-intelligence': TerritorialIntelligenceCanvas,
};

export default function DashboardSuiteApp({
  currentDashboard,
}: DashboardSuiteAppProps) {
  const [filters, setFilters] = useState<FilterState>({
    range: '30D',
    region: 'global',
    segment: 'all',
    industry: 'all',
  });

  const snapshot = useMemo(
    () => buildDashboardSnapshot(currentDashboard, filters),
    [currentDashboard, filters],
  );

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const ActiveDashboardView = dashboardViewRegistry[currentDashboard];

  return (
    <DashboardShell currentDashboard={currentDashboard}>
      <ActiveDashboardView
        snapshot={snapshot}
        filters={filters}
        onFilterChange={updateFilter}
      />
    </DashboardShell>
  );
}
