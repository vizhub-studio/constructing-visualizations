import type { PenguinRow } from './usePenguinsDataset';
import type { NumericColumn } from './columns';

// Keep only the rows that can be placed on the two selected columns.
export function filterRows(
  data: PenguinRow[] | null,
  xColumn: NumericColumn,
  yColumn: NumericColumn,
) {
  return (
    data?.filter(
      (row) =>
        Number.isFinite(xColumn.accessor(row)) &&
        Number.isFinite(yColumn.accessor(row)),
    ) ?? null
  );
}
