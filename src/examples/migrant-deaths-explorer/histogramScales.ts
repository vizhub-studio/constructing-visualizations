import { scaleLinear, scaleUtc } from 'd3-scale';
import type { MonthBin } from './types';

export const top = 12;
export const right = 12;
export const bottom = 34;
export const left = 54;

export function histogramScales(
  bins: MonthBin[],
  width: number,
  height: number,
) {
  const first = bins[0];
  const last = bins.at(-1);
  if (!first || !last || width <= left + right || height <= top + bottom) {
    return null;
  }
  const x = scaleUtc()
    .domain([first.start, last.end])
    .range([left, width - right]);
  const max = bins.reduce((value, bin) => Math.max(value, bin.total), 1);
  const y = scaleLinear()
    .domain([0, max])
    .nice()
    .range([height - bottom, top]);
  return { x, y, width, height };
}

export type HistogramScales = NonNullable<ReturnType<typeof histogramScales>>;
