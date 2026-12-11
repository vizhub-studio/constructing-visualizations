import { scaleQuantile } from 'd3-scale';
import type { ColorScale } from './ColorScale';

// Equal-count classes: thresholds come from the observed distribution.
export function quantileScale(values: number[], colors: string[]): ColorScale {
  const color = scaleQuantile<string>().domain(values).range(colors);
  return { color, colors, thresholds: color.quantiles() };
}
