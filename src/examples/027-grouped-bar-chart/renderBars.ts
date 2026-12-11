import { select } from 'd3-selection';
import type { Model } from './model.ts';
import type { Scales } from './scales.ts';

export function renderBars(layer: SVGGElement, model: Model, scales: Scales) {
  const { x, y, color, withinCountry } = scales;
  select(layer)
    .selectAll<SVGRectElement, Model['bars'][number]>('rect')
    .data(model.bars, (bar) => bar.group + ':' + bar.key)
    .join('rect')
    .attr('x', (bar) => (x(bar.group) ?? 0) + (withinCountry(bar.key) ?? 0))
    .attr('width', withinCountry.bandwidth())
    .attr('y', (bar) => y(bar.high))
    .attr('height', (bar) => y(bar.low) - y(bar.high))
    .attr('fill', (bar) => color(bar.key));
}
