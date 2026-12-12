import { scaleQuantize } from 'd3-scale';
import type { ColorScale } from './ColorScale';

// Equal-width classes: the domain is cut into equal intervals.
export function quantizeScale(
  min: number,
  max: number,
  colors: string[],
): ColorScale {
  const color = scaleQuantize<string>().domain([min, max]).range(colors);
  const thresholds = color.thresholds();
  return { color, colors, thresholds };
}
