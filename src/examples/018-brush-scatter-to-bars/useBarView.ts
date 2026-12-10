import type { Dimensions } from './useDimensions';
import { useAggregatedData } from './useAggregatedData';
import { useBarScales } from './useBarScales';
import { margin } from './config';
import { barXValue, barYValue } from './speciesDatum';
import type { Measure } from './measures';
import type { PenguinRow } from './PenguinRow';

interface Options {
  data: PenguinRow[] | null;
  filteredData: PenguinRow[] | null;
  dimensions: Dimensions | null;
  measure: Measure;
}

export function useBarView(options: Options) {
  const { data, filteredData, dimensions, measure } = options;
  const total = useAggregatedData(data, measure);
  const selected = useAggregatedData(filteredData, measure);
  const scales = useBarScales({
    data: total,
    dimensions,
    margin,
    xValue: barXValue,
    yValue: barYValue,
  });
  const ariaLabel =
    `Bar chart of Palmer Penguins showing ${measure.label} by species, ` +
    'with all penguins faded in the background and the brushed selection ' +
    'solid in the foreground';
  const text = { xAxisLabel: 'Species', yAxisLabel: measure.label };
  return { total, selected, scales, ariaLabel, text };
}
