import { useMemo } from 'react';
import { useScatterScales } from './useScatterScales';
import { filterRows } from './filterRows';
import { margin } from './config';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './usePenguinsDataset';

interface Options {
  data: PenguinRow[] | null;
  width: number;
  height: number;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
}

// The scatter plot's transformation: keep the rows that can be placed on the
// selected columns, and build the position scales for them.
export function useScatterView(options: Options) {
  const { data, width, height, xColumn, yColumn } = options;
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScatterScales({
    data: filteredData,
    width,
    height,
    margin,
    xValue: xColumn.accessor,
    yValue: yColumn.accessor,
  });
  const ariaLabel =
    `Scatter plot of Palmer Penguins showing ${xColumn.label} against ` +
    `${yColumn.label}, colored by species`;
  const text = { xAxisLabel: xColumn.label, yAxisLabel: yColumn.label };
  const values = { xValue: xColumn.accessor, yValue: yColumn.accessor };
  return { filteredData, scales, ariaLabel, text, values };
}
