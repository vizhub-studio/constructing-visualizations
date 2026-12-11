import { scaleQuantize } from 'd3-scale';
import { schemeBlues } from 'd3-scale-chromatic';
import type { ColorScale } from './ColorScale';

// Equal-width classes: the domain is cut into equal intervals.
export function quantizeScale(
  min: number,
  max: number,
  classCount: number,
): ColorScale {
  const colors = [...schemeBlues[classCount]];
  const color = scaleQuantize<string>().domain([min, max]).range(colors);
  const edges = Array.from(
    { length: classCount + 1 },
    (_, i) => min + ((max - min) * i) / classCount,
  );
  return { color, legend: { colors, edges } };
}
