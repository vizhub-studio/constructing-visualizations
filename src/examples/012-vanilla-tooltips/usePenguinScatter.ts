import { useMemo } from 'react';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';

interface Dimensions {
  width: number;
  height: number;
}

// The data side of the scatter plot from Example 008: load the penguins,
// keep the rows that can be placed, and build the scales once the container
// has a size.
export function usePenguinScatter({ width, height }: Dimensions) {
  const { data, error } = usePenguinsDataset();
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
