import type { Swatch } from './renderSwatches';
import {
  categories,
  ordinal,
  sequential,
  diverging,
  quantize,
  quantile,
} from './scales';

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
