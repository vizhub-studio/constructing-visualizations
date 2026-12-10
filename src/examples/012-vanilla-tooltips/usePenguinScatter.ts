import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

interface Dimensions {
  width: number;
  height: number;
}

// The data side of the scatter plot from Example 008: load the penguins,
// keep the rows that can be placed, and build the scales once the container
// has a size.
export function usePenguinScatter({ width, height }: Dimensions) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: filteredData,
    width,
    height,
    margin,
    xValue,
    yValue,
  });
  return { data, error, filteredData, scales: width && height ? scales : null };
}
