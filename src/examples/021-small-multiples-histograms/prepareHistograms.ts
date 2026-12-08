import { bin } from 'd3-array';
import type { HistogramBin } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';
import { histogramDefinitions } from './histogramDefinitions';

const targetBinCount = 20;

export function prepareHistograms(data: PenguinRow[]) {
  const histograms = histogramDefinitions.map(
    ({ id, title, xAxisLabel, binValue }) => {
      // Keep the full source dataset. Filter only this measurement for binning.
      const filteredData = data.filter((penguin) =>
        Number.isFinite(binValue(penguin)),
      );
      const bins = filteredData.length
        ? (bin<PenguinRow, number>()
            .value(binValue)
            .thresholds(targetBinCount)(filteredData) as HistogramBin[])
        : [];

      return { id, title, xAxisLabel, bins };
    },
  );

  // A shared count domain makes bar heights comparable across the panels.
  const yMax = Math.max(
    1,
    ...histograms.flatMap(({ bins }) => bins.map((bin) => bin.length)),
  );

  return { histograms, yMax };
}
