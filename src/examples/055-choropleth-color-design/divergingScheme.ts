import { scaleDiverging } from 'd3-scale';
import { interpolateRdBu } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { incomeDomain } from './config';
import { rampSwatches } from './swatches';
import { divergingDomain } from './incomeValues';

// Diverging only makes sense around a justified midpoint: here the median.
export function divergingScheme(values: number[]): Scheme {
  const [low, mid, high] = divergingDomain(values, incomeDomain);
  const color = scaleDiverging(interpolateRdBu)
    .domain([low, mid, high])
    .clamp(true);
  const ticks = [low, (low + mid) / 2, mid, (mid + high) / 2, high];
  const legend = rampSwatches(color, ticks);
  legend[2].label = `Median: ${mid.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })}`;
  return { color, legend };
}
