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

export const categories = ['A', 'B', 'C', 'D', 'E'];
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

export const thresholds = quantile.quantiles();
