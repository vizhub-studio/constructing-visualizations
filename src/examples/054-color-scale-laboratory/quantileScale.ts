import { scaleQuantile } from 'd3-scale';
import { schemeBlues } from 'd3-scale-chromatic';
import type { ColorScale } from './ColorScale';

// Equal-count classes: thresholds come from the observed distribution.
export function quantileScale(
  values: number[],
  min: number,
  max: number,
  classCount: number,
): ColorScale {
  const colors = [...schemeBlues[classCount]];
  const color = scaleQuantile<string>().domain(values).range(colors);
  const edges = [min, ...color.quantiles(), max];
  return { color, legend: { colors, edges } };
}
