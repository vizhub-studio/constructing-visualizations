import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { histogramBins, selectedBins } from './bins';
import { margin } from './plotStyle';
import type { PenguinRow } from './PenguinRow';

export interface Plot {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
}

interface Options {
  data: PenguinRow[];
  filteredData: PenguinRow[];
  value: (row: PenguinRow) => number;
  dimensions: Dimensions | null;
}

export type HistogramView = ReturnType<typeof useHistogramScales>;

export function useHistogramScales(options: Options) {
  const { data, filteredData, value, dimensions } = options;
  const bins = useMemo(() => histogramBins(data, value), [data, value]);
  const plot = useMemo((): Plot | null => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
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
  }, [bins, dimensions]);
  const selected = useMemo(
    () => (bins ? selectedBins(bins.generator, filteredData, value) : null),
    [bins, filteredData, value],
  );
  return { bins, plot, selected };
}
