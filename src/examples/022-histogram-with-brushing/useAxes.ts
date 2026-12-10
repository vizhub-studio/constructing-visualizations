import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { Plot } from './useHistogramScales';

export function useAxes(plot: Plot | null) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!plot || !xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .style('font-size', '12px')
      .call(axisBottom(plot.x).ticks(5));
    select(yAxis.current)
      .style('font-size', '12px')
      .call(axisLeft(plot.y).ticks(4));
  }, [plot]);
  return { xAxis, yAxis };
}
