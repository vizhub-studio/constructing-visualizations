import type { Dimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useAggregatedData } from './useAggregatedData';
import { useScales } from './useScales';
import { margin, xValue, yValue } from './config';
import type { Measure } from './measures';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

interface Options {
  dimensions: Dimensions | null;
  measure: Measure;
}

export function useSpeciesBars({ dimensions, measure }: Options) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const aggregated = useAggregatedData(data, measure);
  const scales = useScales({
    data: aggregated,
    dimensions,
    margin,
    xValue,
    yValue,
  });
  return { data, error, aggregated, scales };
}
