import {
  scaleOrdinal,
  scaleSequential,
  scaleDiverging,
  scaleQuantize,
  scaleQuantile,
} from 'd3-scale';
import {
  schemeCategory10,
  interpolateViridis,
  interpolateRdBu,
  schemeBlues,
} from 'd3-scale-chromatic';
import type { Swatch } from './renderSwatches';

const categories = ['A', 'B', 'C', 'D', 'E'];
export const ordinal = scaleOrdinal<string, string>()
  .domain(categories)
  .range(schemeCategory10);
export const sequential = scaleSequential(interpolateViridis).domain([0, 100]);
export const diverging = scaleDiverging(interpolateRdBu).domain([-1, 0, 1]);
export const quantize = scaleQuantize<string>()
  .domain([0, 100])
  .range(schemeBlues[4]);
export const quantile = scaleQuantile<string>()
  .domain([0, 1, 2, 3, 4, 5, 8, 20, 60, 100])
  .range(schemeBlues[4]);
const ramp = (a: number, b: number, scale: (x: number) => string) =>
  Array.from({ length: 100 }, (_, i) => {
    const x = a + ((b - a) * i) / 99;
    return { color: scale(x), label: x.toFixed(2) };
  });
const bins = (scale: (x: number) => string): Swatch[] => ramp(0, 100, scale);
export const rows = [
  {
    name: 'scaleOrdinal',
    colors: categories.map((label) => ({
      color: ordinal(label),
      label,
    })),
    labels: categories,
  },
  {
    name: 'scaleSequential',
    colors: ramp(0, 100, sequential),
    labels: ['0', '100'],
  },
  {
    name: 'scaleDiverging',
    colors: ramp(-1, 1, diverging),
    labels: ['-1', '0', '1'],
  },
  {
    name: 'scaleQuantize',
    colors: bins(quantize),
    labels: ['0', '25', '50', '75', '100'],
  },
  { name: 'scaleQuantile', colors: bins(quantile), labels: ['0', '50', '100'] },
];
export const thresholds = quantile.quantiles();
