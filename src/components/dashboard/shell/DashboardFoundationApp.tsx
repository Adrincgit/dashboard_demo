import type { DashboardModuleKey } from '@/data/dashboard/dashboardSuite';
import DashboardSuiteApp from '@/components/dashboard/DashboardSuiteApp';

interface DashboardFoundationAppProps {
  currentDashboard: DashboardModuleKey;
}

export default function DashboardFoundationApp({
  currentDashboard,
}: DashboardFoundationAppProps) {
  return <DashboardSuiteApp currentDashboard={currentDashboard} />;
}
