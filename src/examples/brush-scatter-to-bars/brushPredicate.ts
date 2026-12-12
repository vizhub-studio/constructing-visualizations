import type { PenguinRow } from './PenguinRow';

export interface DomainRect {
  x: [number, number];
  y: [number, number];
}

export function createBrushPredicate(
  rect: DomainRect | null,
  xValue: (row: PenguinRow) => number,
  yValue: (row: PenguinRow) => number,
): (row: PenguinRow) => boolean {
  if (!rect) return () => true;

  const [xMin, xMax] = rect.x;
  const [yMin, yMax] = rect.y;

  return (row) => {
    const x = xValue(row);
    const y = yValue(row);
    return x >= xMin && x <= xMax && y >= yMin && y <= yMax;
  };
}

export function filterByBrush(
  data: PenguinRow[] | null,
  rect: DomainRect | null,
  xValue: (row: PenguinRow) => number,
  yValue: (row: PenguinRow) => number,
) {
  if (!data || !rect) return data;
  return data.filter(createBrushPredicate(rect, xValue, yValue));
}
