import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { countTicks, valueTickSpacing } from './config';
import { margin } from './histogramScales';
import type { HistogramScales } from './histogramScales';

export function renderAxes(
  xAxis: SVGGElement,
  yAxis: SVGGElement,
  { x, y, width, height }: HistogramScales,
) {
  const valueTicks = Math.floor(width / valueTickSpacing);
  select(xAxis)
    .attr('transform', `translate(0,${height - margin.bottom})`)
    .call(axisBottom(x).ticks(valueTicks));
  select(yAxis)
    .attr('transform', `translate(${margin.left},0)`)
    .call(axisLeft(y).ticks(countTicks, 'd'));
}
