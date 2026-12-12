import type { PenguinRow } from './PenguinRow';

export const xValue = (row: PenguinRow) => row.bill_length_mm;
export const yValue = (row: PenguinRow) => row.bill_depth_mm;

export function filterRows(data: PenguinRow[] | null) {
  return (
    data?.filter(
      (row) => Number.isFinite(xValue(row)) && Number.isFinite(yValue(row)),
    ) ?? null
  );
}
