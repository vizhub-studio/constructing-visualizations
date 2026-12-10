import { useMemo } from 'react';
import { bin } from 'd3-array';
import type { PenguinRow } from './PenguinRow';
import type { HistogramBin } from './binAccessors';
import type { NumericAttribute } from './NumericAttribute';

export function useHistogramBins(
  data: PenguinRow[] | null,
  attribute: NumericAttribute,
  binCount: number,
): HistogramBin[] | null {
  return useMemo(() => {
    if (!data) return null;

    const bins = bin<PenguinRow, number>()
      .value(attribute.accessor)
      .thresholds(binCount)(data);

    const actualBinCount = bins.length;

    return bins.map((bin, index) =>
      Object.assign(bin, { key: `${actualBinCount}-${index}` }),
    );
  }, [data, attribute, binCount]);
}
