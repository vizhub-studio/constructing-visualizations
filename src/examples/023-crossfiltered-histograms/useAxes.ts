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
      .call(axisBottom(plot.x).ticks(5))
      .attr('font-size', 12);
    select(yAxis.current)
      .call(axisLeft(plot.y).ticks(4))
      .attr('font-size', 12);
  }, [plot]);
  return { xAxis, yAxis };
}
