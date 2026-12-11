import type { Selection } from 'd3-selection';
import type { Model } from './model.ts';
import type { makeScales } from './scales.ts';

export function renderBars(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  model: Model,
  scales: ReturnType<typeof makeScales>,
) {
  const { x, y, color } = scales;
  selection
    .selectAll<SVGRectElement, Model['bars'][number]>('rect')
    .data(model.bars, (bar) => bar.group + ':' + bar.key)
    .join('rect')
    .attr('x', (bar) => x(bar.group) ?? 0)
    .attr('width', x.bandwidth())
    .attr('y', (bar) => y(bar.high))
    .attr('height', (bar) => y(bar.low) - y(bar.high))
    .attr('fill', (bar) => color(bar.key));
}
