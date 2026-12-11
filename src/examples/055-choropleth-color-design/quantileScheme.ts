import { extent } from 'd3-array';
import { scaleQuantile } from 'd3-scale';
import { schemeBlues } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { formatIncome } from './swatches';

// Five classes with about the same number of counties in each.
export function quantileScheme(values: number[]): Scheme {
  const colors = schemeBlues[5];
  const scale = scaleQuantile<string>().domain(values).range(colors);
  // The caller passes a nonempty array, so the extent is defined.
  const [min, max] = extent(values) as [number, number];
  const edges = [min, ...scale.quantiles(), max];
  const legend = colors.map((color, i) => ({
    color,
    label: `${formatIncome(edges[i])}–${formatIncome(edges[i + 1])}`,
  }));
  return { color: scale, legend };
}
