import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { filterRows } from './filterRows';
import { margin } from './config';
import type { NumericColumn } from './columns';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

interface Options {
  dimensions: Dimensions | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
}

// The data side of the scatter plot: load the penguins, keep the rows that
// can be placed on the selected columns, and build the scales for them.
export function useMenuScatter({ dimensions, xColumn, yColumn }: Options) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScales({
    data: filteredData,
    dimensions,
    margin,
    xValue: xColumn.accessor,
    yValue: yColumn.accessor,
  });
  return { data, error, filteredData, scales };
}
