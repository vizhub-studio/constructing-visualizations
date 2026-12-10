import { select } from 'd3-selection';
import type { Sample } from './grid';
import { overlayCells } from './overlayCells';
import { exactOutline } from './exactOutline';

export function renderOverlay(
  layer: SVGGElement,
  points: Sample[],
  width: number,
  height: number,
  size: number,
) {
  const group = select(layer);
  group
    .selectAll<SVGRectElement, ReturnType<typeof overlayCells>[number]>('rect')
    .data(overlayCells(points, width, height, size))
    .join('rect')
    .attr('x', (d) => d.x)
    .attr('y', (d) => d.y)
    .attr('width', (d) => d.width)
    .attr('height', (d) => d.height)
    .attr('fill', (d) => d.sample.color)
    .attr('fill-opacity', 0.13)
    .attr('stroke', '#888')
    .attr('stroke-opacity', 0.25)
    .attr('stroke-width', 0.4);
  const outline = exactOutline(points, width, height);
  group
    .selectAll<SVGPathElement, string>('path')
    .data(outline ? [outline] : [])
    .join('path')
    .attr('d', (d) => d)
    .attr('fill', 'none')
    .attr('stroke', '#000')
    .attr('stroke-width', 0.7);
}
