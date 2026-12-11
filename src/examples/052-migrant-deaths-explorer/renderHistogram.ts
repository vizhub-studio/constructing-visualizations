import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { bottom, left, type HistogramScales } from './histogramScales';
import type { MonthBin } from './types';

export function renderHistogram(
  marks: SVGGElement,
  timeAxis: SVGGElement,
  countAxis: SVGGElement,
  bins: MonthBin[],
  { x, y, width, height }: HistogramScales,
) {
  select(timeAxis)
    .attr('transform', `translate(0,${height - bottom})`)
    .call(axisBottom(x).ticks(Math.max(2, Math.floor(width / 100))));
  select(countAxis)
    .attr('transform', `translate(${left},0)`)
    .call(axisLeft(y).ticks(4, 'd'));
  select(marks)
    .selectAll<SVGRectElement, MonthBin>('rect')
    .data(bins, (d) => d.start)
    .join('rect')
    .attr('x', (d) => x(d.start))
    .attr('y', (d) => y(d.total))
    .attr('width', (d) => Math.max(0, x(d.end) - x(d.start) - 1))
    .attr('height', (d) => y(0) - y(d.total))
    .attr('fill', '#555555');
}
