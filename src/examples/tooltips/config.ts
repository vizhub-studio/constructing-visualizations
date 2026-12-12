import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';

export const xValue = (row: PenguinRow) => row.bill_length_mm;
export const yValue = (row: PenguinRow) => row.bill_depth_mm;

export const margin: Margin = { top: 60, right: 20, bottom: 60, left: 80 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const xAxisLabel = 'Bill Length (mm)';
export const yAxisLabel = 'Bill Depth (mm)';
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;
export const ariaLabel =
  'Scatter plot of Palmer Penguins bill length and bill depth with tooltips';

export function filterRows(data: PenguinRow[] | null) {
  return (
    data?.filter(
      (row) => Number.isFinite(xValue(row)) && Number.isFinite(yValue(row)),
    ) ?? null
  );
}
