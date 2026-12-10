import type { Sample } from './grid';
import { Delaunay } from 'd3-delaunay';

export function overlayCells(
  points: Sample[],
  width: number,
  height: number,
  size: number,
) {
  if (
    !points.length ||
    ![width, height, size].every((value) => Number.isFinite(value) && value > 0)
  )
    return [];
  const delaunay = Delaunay.from(
    points,
    (point) => point.x,
    (point) => point.y,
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
