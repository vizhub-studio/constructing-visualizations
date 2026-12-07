import { Delaunay } from 'd3-delaunay';
import { select } from 'd3-selection';
import type { Sample } from './grid';

export function overlayCells(
  points: Sample[],
  width: number,
  height: number,
  size: number,
) {
  if (!points.length || width <= 0 || height <= 0) return [];
  const delaunay = Delaunay.from(
    points,
    (p) => p.x,
    (p) => p.y,
  );
  const cells = [];
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      const w = Math.min(size, width - x),
        h = Math.min(size, height - y);
      const nearest = delaunay.find(x + w / 2, y + h / 2, 0);
      cells.push({ x, y, width: w, height: h, sample: points[nearest] });
    }
  }
  return cells;
}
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
  const outline = points.length
    ? Delaunay.from(
        points,
        (p) => p.x,
        (p) => p.y,
      )
        .voronoi([0, 0, width, height])
        .render()
    : null;
  group
    .selectAll<SVGPathElement, string>('path')
    .data(outline ? [outline] : [])
    .join('path')
    .attr('d', (d) => d)
    .attr('fill', 'none')
    .attr('stroke', '#000')
    .attr('stroke-width', 0.7);
}
