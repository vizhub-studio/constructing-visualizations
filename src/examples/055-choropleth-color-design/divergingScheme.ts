import { median } from 'd3-array';
import { scaleDiverging } from 'd3-scale';
import { interpolateRdBu } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { incomeDomain } from './config';
import { rampSwatches } from './swatches';

// Diverging only makes sense around a justified midpoint: here the median.
export function divergingScheme(values: number[]): Scheme {
  const [low, high] = incomeDomain;
  // The caller passes a nonempty array, so the median is defined.
  const mid = median(values) as number;
  const color = scaleDiverging(interpolateRdBu)
    .domain([low, mid, high])
    .clamp(true);
  const ticks = [low, (low + mid) / 2, mid, (mid + high) / 2, high];
  return { color, legend: rampSwatches(color, ticks) };
}
