import { symbol, symbolCircle, symbolSquare, symbolTriangle } from 'd3-shape';
import type { Selection } from 'd3-selection';
import { data, type Point } from './data.ts';
import { simulate } from './simulate.ts';
import type { Vision } from './matrices';

export function renderMarks(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  {
    vision,
    palette,
    redundant,
  }: {
    vision: Vision;
    palette: string[];
    redundant: boolean;
  },
) {
  const shapes = [symbolCircle, symbolSquare, symbolTriangle];
  const shape = symbol<Point>()
    .size(100)
    .type((d) => (redundant ? shapes[d.group] : symbolCircle));
  selection
    .selectAll<SVGPathElement, Point>('path')
    .data(data)
    .join('path')
    .attr('d', shape)
    .attr('transform', (d) => `translate(${d.x},${d.y})`)
    .attr('fill', (d) => simulate(palette[d.group], vision))
    .attr('stroke', '#333')
    .attr('stroke-width', 0.5);
}
