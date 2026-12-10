import { extent } from 'd3-array';
import type { PenguinRow } from './usePenguinsDataset';

export interface Accessor {
  (row: PenguinRow): number;
}

// A point needs both coordinates. Compute both domains from the same rows.
export function getDomains(
  data: PenguinRow[] | null,
  xValue: Accessor,
  yValue: Accessor,
) {
  const valid = data?.filter(
    (d) => Number.isFinite(xValue(d)) && Number.isFinite(yValue(d)),
  );
  if (!valid?.length) return null;
  const [xMin, xMax] = extent(valid, xValue);
  const [yMin, yMax] = extent(valid, yValue);
  if (
    xMin === undefined ||
    xMax === undefined ||
    yMin === undefined ||
    yMax === undefined
  )
    return null;
  return { xDomain: [xMin, xMax], yDomain: [yMin, yMax] };
}
