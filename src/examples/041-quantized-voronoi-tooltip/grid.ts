import { Delaunay } from 'd3-delaunay';

export interface Sample {
  x: number;
  y: number;
  date: string;
  series: string;
  value: number;
  color: string;
}

// Sample each visited cell at its center, including clipped boundary cells.
export function makeLookup(
  points: Sample[],
  width: number,
  height: number,
  size: number,
) {
  if (![width, height, size].every((n) => Number.isFinite(n) && n > 0)) {
    return (_x: number, _y: number): Sample | null => null;
  }
  const cells = new Map<number, Sample | null>();
  const columns = Math.ceil(width / size);
  const delaunay = Delaunay.from(
    points,
    (point) => point.x,
    (point) => point.y,
  );
  return (x: number, y: number) => {
    if (!(x >= 0 && y >= 0 && x < width && y < height)) return null;
    const col = Math.floor(x / size);
    const row = Math.floor(y / size);
    const key = row * columns + col;
    if (cells.has(key)) return cells.get(key) ?? null;
    const cx = (col * size + Math.min(width, (col + 1) * size)) / 2;
    const cy = (row * size + Math.min(height, (row + 1) * size)) / 2;
    // Same deterministic search seed as the overlay, including exact ties.
    const best = points.length ? points[delaunay.find(cx, cy, 0)] : null;
    cells.set(key, best);
    return best;
  };
}
