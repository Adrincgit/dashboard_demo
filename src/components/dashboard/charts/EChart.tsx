import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import {
  BarChart,
  GaugeChart,
  GraphChart,
  HeatmapChart,
  LineChart,
  PieChart,
  SankeyChart,
  ScatterChart,
  TreemapChart,
} from 'echarts/charts';
import {
  CalendarComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  VisualMapComponent,
  CalendarComponent,
  BarChart,
  LineChart,
  PieChart,
  TreemapChart,
  HeatmapChart,
  ScatterChart,
  GaugeChart,
  GraphChart,
  SankeyChart,
  CanvasRenderer,
]);

interface EChartProps {
  option: Record<string, unknown>;
  className?: string;
  height?: number | string;
}

export default function EChart({
  option,
  className,
  height = 320,
}: EChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const chart = echarts.init(containerRef.current);
    chart.setOption(option, { notMerge: true });

    const resizeChart = () => chart.resize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resizeChart())
        : null;

    resizeObserver?.observe(containerRef.current);
    window.addEventListener('resize', resizeChart);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resizeChart);
      chart.dispose();
    };
  }, [option]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height, width: '100%' }}
    />
  );
}
