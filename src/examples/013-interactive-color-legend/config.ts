import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';

// Accessors extract the x, y, and color values from each row of the dataset.
export const xValue = (row: PenguinRow) => row.bill_length_mm;
export const yValue = (row: PenguinRow) => row.bill_depth_mm;
export const colorValue = (row: PenguinRow) => row.species;

// A small colorblind-friendly palette for the three penguin species.
export const colorRange = ['#4E79A7', '#F28E2B', '#59A14F'];

// The right margin is wide enough to hold the color legend.
export const margin: Margin = { top: 60, right: 150, bottom: 60, left: 80 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const xAxisLabel = 'Bill Length (mm)';
export const yAxisLabel = 'Bill Depth (mm)';
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;
export const markRadius = 3;

// Keep only the rows that can be placed: both measurements are present.
export function filterRows(data: PenguinRow[] | null) {
  return (
    data?.filter(
      (row) => Number.isFinite(xValue(row)) && Number.isFinite(yValue(row)),
    ) ?? null
  );
}
