export interface Sample {
  x: number;
  y: number;
  date: string;
  series: string;
  value: number;
  color: string;
}

// Sample each visited cell at its center, including clipped boundary cells.
export function makeLookup(points: Sample[], width: number, height: number, size: number) {
  const cells = new Map<number, Sample | null>();
  const columns = Math.ceil(width / size);
  return (x: number, y: number) => {
    if (!(x >= 0 && y >= 0 && x < width && y < height)) return null;
    const col = Math.floor(x / size);
    const row = Math.floor(y / size);
    const key = row * columns + col;
    if (cells.has(key)) return cells.get(key) ?? null;
    const cx = (col * size + Math.min(width, (col + 1) * size)) / 2;
    const cy = (row * size + Math.min(height, (row + 1) * size)) / 2;
    let best: Sample | null = null;
    let distance = Infinity;
    for (const point of points) {
      const squared = (cx - point.x) ** 2 + (cy - point.y) ** 2;
      if (squared < distance) {
        best = point;
        distance = squared;
      }
    }
    cells.set(key, best);
    return best;
  };
}
