import { scaleSequential } from 'd3-scale';
import type { Scheme } from './Scheme';
import { incomeDomain, incomeTicks } from './config';
import { rampSwatches } from './swatches';

// Continuous, clamped to one fixed domain so the schemes compare fairly.
export function sequentialScheme(interpolator: (t: number) => string): Scheme {
  const color = scaleSequential(interpolator)
    .domain(incomeDomain)
    .clamp(true);
  return { color, legend: rampSwatches(color, incomeTicks) };
}
