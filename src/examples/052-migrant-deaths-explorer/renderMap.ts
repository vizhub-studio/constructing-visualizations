import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { scaleSqrt } from 'd3-scale';
import { select } from 'd3-selection';
import type { Countries } from './mapGeometry';
import type { Incident } from './types';

export function projectMap(
  countries: Countries,
  incidents: Incident[],
  width: number,
  height: number,
) {
  const projection = geoNaturalEarth1().fitExtent(
    [
      [8, 8],
      [width - 8, height - 8],
    ],
    { type: 'Sphere' },
  );
  const path = geoPath(projection);
  const max = incidents.reduce((n, row) => Math.max(n, row.total ?? 0), 1);
  const radius = scaleSqrt().domain([0, max]).range([2, 12]);
  return {
    sphere: path({ type: 'Sphere' }) ?? '',
    land: countries.features.map((feature) => path(feature) ?? ''),
    points: incidents.flatMap((incident, id) => {
      const point = incident.coordinates && projection(incident.coordinates);
      return point
        ? [
            {
              id,
              x: point[0],
              y: point[1],
              r: radius(incident.total ?? 0),
              date: incident.date,
            },
          ]
        : [];
    }),
  };
}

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
