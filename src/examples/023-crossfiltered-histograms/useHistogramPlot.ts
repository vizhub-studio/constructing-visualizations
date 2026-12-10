import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import { histogramBins, selectedBins } from './bins';
import { margin } from './histogramConfig';
import type { PenguinRow } from './usePenguinsDataset';

export function useHistogramPlot(
  data: PenguinRow[],
  filteredData: PenguinRow[],
  value: (row: PenguinRow) => number,
  width: number,
  height: number,
) {
  const bins = useMemo(() => histogramBins(data, value), [data, value]);
  const plot = useMemo(() => {
    if (
      !bins ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;
    const x = scaleLinear()
      .domain(bins.domain)
      .range([margin.left, width - margin.right]);
    const y = scaleLinear()
      .domain([0, Math.max(1, ...bins.baseline.map((b) => b.length))])
      .nice()
      .range([height - margin.bottom, margin.top]);
    return { x, y };
  }, [bins, width, height]);
  const selected = useMemo(
    () => (bins ? selectedBins(bins.generator, filteredData, value) : null),
    [bins, filteredData, value],
  );
  return { bins, plot, selected };
}
export type HistogramPlot = NonNullable<
  ReturnType<typeof useHistogramPlot>['plot']
>;
