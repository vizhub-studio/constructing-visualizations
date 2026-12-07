import { bin, extent, type HistogramGeneratorNumber } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { HistogramBin } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';

export const targetBinCount = 20;
export type BinGenerator = HistogramGeneratorNumber<PenguinRow, number>;

// Domain and thresholds come from the full data only, never from pixel size,
// so bin boundaries (and keys) are identical across resizes and filters.
export function histogramBins(
  data: PenguinRow[],
  value: (row: PenguinRow) => number,
) {
  const validData = data.filter((row) => Number.isFinite(value(row)));
  const [min, max] = extent(validData, value);
  if (min === undefined || max === undefined) return null;
  const scale = scaleLinear().domain([min, max]).nice();
  const domain = scale.domain() as [number, number];
  const generator: BinGenerator = bin<PenguinRow, number>()
    .value(value)
    .domain(domain)
    .thresholds(scale.ticks(targetBinCount));
  return {
    domain,
    generator,
    baseline: generator(validData) as HistogramBin[],
  };
}

export function selectedBins(
  generator: BinGenerator,
  filteredData: PenguinRow[],
  value: (row: PenguinRow) => number,
) {
  return generator(
    filteredData.filter((row) => Number.isFinite(value(row))),
  ) as HistogramBin[];
}
