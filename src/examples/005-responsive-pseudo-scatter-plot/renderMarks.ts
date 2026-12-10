import type { Selection } from 'd3-selection';
import { scaleLinear } from 'd3-scale';
import { data, ORIGINAL_WIDTH, ORIGINAL_HEIGHT, RADIUS } from './config';

export function renderMarks(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { width, height }: { width: number; height: number },
) {
  const xScale = scaleLinear()
    .domain([0, ORIGINAL_WIDTH])
    .range([0, width]);
  const yScale = scaleLinear()
    .domain([0, ORIGINAL_HEIGHT])
    .range([0, height]);

  selection
    .selectAll('circle')
    .data(data)
    .join('circle')
    .attr('cx', (d) => xScale(d.x))
    .attr('cy', (d) => yScale(d.y))
    .attr('r', RADIUS);
}
