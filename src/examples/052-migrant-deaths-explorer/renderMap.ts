import { select } from 'd3-selection';
import type { projectMap } from './projectMap';

export { projectMap } from './projectMap';

type Point = ReturnType<typeof projectMap>['points'][number];

export function renderPoints(group: SVGGElement, points: Point[]) {
  select(group)
    .selectAll<SVGCircleElement, Point>('circle')
    .data(points, (d) => d.id)
    .join('circle')
    .attr('cx', (d) => d.x)
    .attr('cy', (d) => d.y)
    .attr('r', (d) => d.r)
    .attr('fill', '#252525')
    .attr('opacity', 0.66);
}
