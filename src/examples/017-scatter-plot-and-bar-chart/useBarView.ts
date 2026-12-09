import { useAggregatedData } from './useAggregatedData';
import { useBarScales } from './useBarScales';
import { margin } from './config';
import { barXValue, barYValue } from './speciesDatum';
import type { Measure } from './measures';
import type { PenguinRow } from './usePenguinsDataset';

interface Options {
  data: PenguinRow[] | null;
  width: number;
  height: number;
  measure: Measure;
}

// The bar chart's transformation: group the same rows by species, aggregate
// each group with the selected measure, and build the bar scales.
export function useBarView({ data, width, height, measure }: Options) {
  const aggregated = useAggregatedData(data, measure);
  const scales = useBarScales({
    data: aggregated,
    width,
    height,
    margin,
    xValue: barXValue,
    yValue: barYValue,
  });
  const ariaLabel =
    `Bar chart of Palmer Penguins showing ${measure.label} ` + 'by species';
  const text = { xAxisLabel: 'Species', yAxisLabel: measure.label };
  return { aggregated, scales, ariaLabel, text };
}
