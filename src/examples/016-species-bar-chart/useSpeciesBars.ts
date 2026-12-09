import { usePenguinsDataset } from './usePenguinsDataset';
import { useAggregatedData } from './useAggregatedData';
import { useScales } from './useScales';
import { margin, xValue, yValue } from './config';
import type { Measure } from './measures';

interface Options {
  width: number;
  height: number;
  measure: Measure;
}

// The data side of the bar chart: load the penguins, aggregate them into one
// value per species for the selected measure, and build the scales.
export function useSpeciesBars({ width, height, measure }: Options) {
  const { data, error } = usePenguinsDataset();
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
