import { scaleQuantile } from 'd3-scale';
import type { ColorScale } from './ColorScale';

// Quantile thresholds follow the data; ties can make class counts unequal.
export function quantileScale(values: number[], colors: string[]): ColorScale {
  const color = scaleQuantile<string>().domain(values).range(colors);
  return { color, colors, thresholds: color.quantiles() };
}
