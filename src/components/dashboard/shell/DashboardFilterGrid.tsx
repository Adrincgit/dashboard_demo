import { ChevronDown } from 'lucide-react';
import {
  industryOptions,
  rangeOptions,
  regionOptions,
  segmentOptions,
  type FilterState,
} from '@/data/dashboard/dashboardSuite';

interface DashboardFilterGridProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

export default function DashboardFilterGrid({
  filters,
  onFilterChange,
}: DashboardFilterGridProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {[
        { label: 'Rango', value: filters.range, options: rangeOptions, key: 'range' },
        { label: 'Region', value: filters.region, options: regionOptions, key: 'region' },
        { label: 'Segmento', value: filters.segment, options: segmentOptions, key: 'segment' },
        { label: 'Industria', value: filters.industry, options: industryOptions, key: 'industry' },
      ].map((filter) => (
        <label key={filter.label} className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dashboard-text-muted)]">
            {filter.label}
          </span>
          <span className="flex items-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-4 py-3">
            <select
              value={filter.value}
              onChange={(event) =>
                onFilterChange(
                  filter.key as keyof FilterState,
                  event.target.value as FilterState[keyof FilterState],
                )
              }
              className="w-full appearance-none bg-transparent text-sm font-medium text-[var(--dashboard-text)] outline-none"
            >
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="ml-3 shrink-0 text-[var(--dashboard-text-soft)]" />
          </span>
        </label>
      ))}
    </div>
  );
}
