import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import {
  BarChart,
  GaugeChart,
  GraphChart,
  HeatmapChart,
  LineChart,
  MapChart,
  PieChart,
  SankeyChart,
  ScatterChart,
  TreemapChart,
} from 'echarts/charts';
import {
  CalendarComponent,
  GeoComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  VisualMapComponent,
  CalendarComponent,
  GeoComponent,
  BarChart,
  LineChart,
  PieChart,
  MapChart,
  TreemapChart,
  HeatmapChart,
  ScatterChart,
  GaugeChart,
  GraphChart,
  SankeyChart,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
]);

export { echarts };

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
  const chartRef = useRef<echarts.EChartsType | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    chartRef.current = echarts.getInstanceByDom(containerRef.current) ?? echarts.init(containerRef.current);

    const resizeChart = () => chartRef.current?.resize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resizeChart())
        : null;

    resizeObserver?.observe(containerRef.current);
    window.addEventListener('resize', resizeChart);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resizeChart);
      chartRef.current?.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, {
      notMerge: true,
      lazyUpdate: false,
    });
  }, [option]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height, width: '100%' }}
    />
  );
}
