import { scaleLinear } from 'd3-scale';
import type { ValueBin } from './bins';

export const margin = { top: 10, right: 12, bottom: 44, left: 48 };
const minPlotWidth = 160;

export function histogramScales(
  bins: ValueBin[],
  width: number,
  height: number,
) {
  const first = bins[0];
  const last = bins.at(-1);
  const plotWidth = width - margin.left - margin.right;
  if (
    !first ||
    !last ||
    plotWidth < minPlotWidth ||
    height <= margin.top + margin.bottom
  ) {
    return null;
  }
  const x = scaleLinear()
    .domain([first.x0, last.x1])
    .range([margin.left, width - margin.right]);
  const maxCount = bins.reduce((max, bin) => Math.max(max, bin.count), 1);
  const y = scaleLinear()
    .domain([0, maxCount])
    .nice()
    .range([height - margin.bottom, margin.top]);
  return { x, y, width, height };
}

export type HistogramScales = NonNullable<ReturnType<typeof histogramScales>>;
