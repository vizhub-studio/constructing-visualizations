import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { useColorScale } from './useColorScale';
import { filterRows, margin, xValue, yValue } from './config';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function useColoredScatter(dimensions: Dimensions | null) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: filteredData,
    dimensions,
    margin,
    xValue,
    yValue,
  });
  const colorScale = useColorScale(filteredData);
  return { data, error, filteredData, scales, colorScale };
}
