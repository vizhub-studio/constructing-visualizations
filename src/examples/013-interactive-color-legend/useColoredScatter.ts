import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { useColorScale } from './useColorScale';
import { filterRows, margin, xValue, yValue } from './config';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

interface Dimensions {
  width: number;
  height: number;
}

// The data side of the scatter plot from Example 008, plus a color scale
// built from the species that are present in the placeable rows.
export function useColoredScatter({ width, height }: Dimensions) {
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
  const colorScale = useColorScale(filteredData);
  return { data, error, filteredData, scales, colorScale };
}
