import { scaleSequential } from 'd3-scale';
import { interpolateBlues } from 'd3-scale-chromatic';
import type { ColorScale } from './ColorScale';
import { rampSteps } from './config';

// Continuous: every value gets its own color along the interpolator.
export function sequentialScale(min: number, max: number): ColorScale {
  const color = scaleSequential(interpolateBlues).domain([min, max]);
  const samples = Array.from(
    { length: rampSteps },
    (_, i) => min + ((max - min) * i) / (rampSteps - 1),
  );
  return {
    color,
    legend: {
      colors: samples.map((value) => color(value)),
      edges: [min, max],
    },
  };
}
