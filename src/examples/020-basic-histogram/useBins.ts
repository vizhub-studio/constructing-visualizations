import { useMemo } from 'react';
import { bin } from 'd3-array';
import { binValue, targetBinCount } from './config';
import type { HistogramBin } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';

// d3.bin turns continuous measurements into intervals containing rows.
export function useBins(data: PenguinRow[] | null) {
  return useMemo(() => {
    if (!data) return null;

    // Keep the full dataset; filter only the measurements being binned.
    const filteredData = data.filter((penguin) =>
      Number.isFinite(binValue(penguin)),
    );
    if (!filteredData.length) return null;

    return bin<PenguinRow, number>().value(binValue).thresholds(targetBinCount)(
      filteredData,
    ) as HistogramBin[];
  }, [data]);
}
