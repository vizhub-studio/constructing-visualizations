import type { Selection } from 'd3-selection';
import type { PenguinRow } from './PenguinRow';
import { colorValue, seamOverlap } from './config';

export interface RenderStripOptions {
  data: PenguinRow[];
  color: (value: number) => string;
  width: number;
  height: number;
}

export function renderStrip(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { data, color, width, height }: RenderStripOptions,
) {
  const stripeWidth = width / data.length;

  selection
    .selectAll('rect')
    .data(data)
    .join('rect')
    .attr('x', (_, i) => i * stripeWidth)
    .attr('width', stripeWidth + seamOverlap)
    .attr('height', height)
    .attr('fill', (penguin) => color(colorValue(penguin)));
}
