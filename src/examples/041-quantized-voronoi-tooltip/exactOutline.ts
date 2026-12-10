import { Delaunay } from 'd3-delaunay';
import type { Sample } from './grid';

export function exactOutline(points: Sample[], width: number, height: number) {
  if (!points.length || width <= 0 || height <= 0) return null;
  return Delaunay.from(
    points,
    (point) => point.x,
    (point) => point.y,
  )
    .voronoi([0, 0, width, height])
    .render();
}
