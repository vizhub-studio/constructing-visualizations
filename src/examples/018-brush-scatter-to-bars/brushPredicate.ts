import type { PenguinRow } from './usePenguinsDataset';

// A brush selection expressed in data space rather than pixels. Each interval
// is stored low-to-high, so it reads like a numeric range even though the y
// scale is flipped on screen.
export interface DomainRect {
  x: [number, number];
  y: [number, number];
}

// This is the heart of the example: turning a brushed rectangle into a data
// predicate. The pixels have already been inverted through the scales into
// `rect`; here we simply test every row against that interval. Rows with
// missing measurements fail the comparisons automatically, so they are never
// selected. With no rectangle, every row passes and the bar chart shows the
// full dataset.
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

// The rows inside the brushed rectangle, or every row when nothing is
// brushed.
export function filterByBrush(
  data: PenguinRow[] | null,
  rect: DomainRect | null,
  xValue: (row: PenguinRow) => number,
  yValue: (row: PenguinRow) => number,
) {
  if (!data || !rect) return data;
  return data.filter(createBrushPredicate(rect, xValue, yValue));
}
