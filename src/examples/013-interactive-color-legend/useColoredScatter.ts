import { useMemo } from 'react';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { useColorScale } from './useColorScale';
import { filterRows, margin, xValue, yValue } from './config';

interface Dimensions {
  width: number;
  height: number;
}

// The data side of the scatter plot from Example 008, plus a color scale
// built from the species that are present in the placeable rows.
export function useColoredScatter({ width, height }: Dimensions) {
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
  const colorScale = useColorScale(filteredData);
  return { data, error, filteredData, scales, colorScale };
}
