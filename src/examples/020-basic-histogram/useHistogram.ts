import { useMemo } from 'react';
import { bin } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';
import type { HistogramBin } from './renderMarks';
import { margin, targetBinCount } from './config';

const binValue = (penguin: PenguinRow) => penguin.body_mass_g;

export function useHistogram(
  data: PenguinRow[] | null,
  width: number,
  height: number,
) {
  const bins = useMemo(() => {
    if (!data) return null;
    const filteredData = data.filter((row) => Number.isFinite(binValue(row)));
    if (!filteredData.length) return null;
    return bin<PenguinRow, number>().value(binValue).thresholds(targetBinCount)(
      filteredData,
    ) as HistogramBin[];
  }, [data]);

  const scales = useMemo(() => {
    if (
      !bins ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;
    const xScale = scaleLinear()
      .domain([bins[0].x0, bins[bins.length - 1].x1])
      .range([margin.left, width - margin.right]);
    const yScale = scaleLinear()
      .domain([0, Math.max(...bins.map((bin) => bin.length))])
      .nice()
      .range([height - margin.bottom, margin.top]);
    return { xScale, yScale };
  }, [bins, width, height]);
  return { bins, scales };
}
