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
  width: number;
  height: number;
  measure: Measure;
}

// The data side of the bar chart: load the penguins, aggregate them into one
// value per species for the selected measure, and build the scales.
export function useSpeciesBars({ width, height, measure }: Options) {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const aggregated = useAggregatedData(data, measure);
  const scales = useScales({
    data: aggregated,
    width,
    height,
    margin,
    xValue,
    yValue,
  });
  return { data, error, aggregated, scales };
}
