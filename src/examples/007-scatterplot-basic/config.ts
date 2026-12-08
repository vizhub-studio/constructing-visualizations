import type { PenguinRow } from './usePenguinsDataset';

export const xValue = (row: PenguinRow) => row.bill_length_mm;
export const yValue = (row: PenguinRow) => row.bill_depth_mm;

// Rows with a missing x or y measurement cannot be placed, so they are left
// out of the plot (but kept in the loaded data).
export function filterRows(data: PenguinRow[] | null) {
  return (
    data?.filter(
      (row) => Number.isFinite(xValue(row)) && Number.isFinite(yValue(row)),
    ) ?? null
  );
}
