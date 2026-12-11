import type { ColorBand, ColorScale } from './ColorScale';

// Stretch the classes to the histogram's domain: the first band starts at the
// left edge and the last band ends at the right edge.
export function colorBands(
  { colors, thresholds }: ColorScale,
  domain: number[],
): ColorBand[] {
  const [min, max] = domain;
  const limits = [min, ...thresholds, max];
  return colors.map((color, i) => ({
    x0: limits[i],
    x1: limits[i + 1],
    color,
  }));
}
