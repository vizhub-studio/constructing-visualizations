import { useAggregatedData } from './useAggregatedData';
import { useBarScales } from './useBarScales';
import { margin } from './config';
import { barXValue, barYValue } from './speciesDatum';
import type { Measure } from './measures';
import type { PenguinRow } from './usePenguinsDataset';

interface Options {
  data: PenguinRow[] | null;
  filteredData: PenguinRow[] | null;
  width: number;
  height: number;
  measure: Measure;
}

// The bar chart's transformation, applied twice: to every row for the faded
// background, and to the brushed rows for the solid foreground. The scales
// come from the full aggregation, so the axis and every bar slot hold still
// while the brush moves; a species the selection excludes keeps its slot.
export function useBarView(options: Options) {
  const { data, filteredData, width, height, measure } = options;
  const total = useAggregatedData(data, measure);
  const selected = useAggregatedData(filteredData, measure);
  const scales = useBarScales({
    data: total,
    ...{ width, height, margin },
    ...{ xValue: barXValue, yValue: barYValue },
  });
  const ariaLabel =
    `Bar chart of Palmer Penguins showing ${measure.label} by species, ` +
    'with all penguins faded in the background and the brushed selection ' +
    'solid in the foreground';
  const text = { xAxisLabel: 'Species', yAxisLabel: measure.label };
  return { total, selected, scales, ariaLabel, text };
}
