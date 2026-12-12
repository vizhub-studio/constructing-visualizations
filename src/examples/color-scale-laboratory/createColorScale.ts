import { extent } from 'd3-array';
import type { ColorScale } from './ColorScale';
import { rampSteps } from './config.ts';
import { paletteColors, paletteInterpolator } from './palettes.ts';
import { quantileScale } from './quantileScale.ts';
import { quantizeScale } from './quantizeScale.ts';
import { sequentialScale } from './sequentialScale.ts';
import type { ScaleChoice } from './types';

export function createColorScale(
  values: number[],
  { kind, classCount, palette }: ScaleChoice,
): ColorScale | null {
  const finite = values.filter(Number.isFinite);
  if (!finite.length) return null;
  const [min, max] = extent(finite) as [number, number];
  const interpolate = paletteInterpolator(palette);
  const colors = paletteColors(palette, classCount);
  if (min === max) {
    const color = kind === 'sequential' ? interpolate(0.5) : colors.at(-1)!;
    return { color: () => color, colors: [color], thresholds: [] };
  }
  switch (kind) {
    case 'sequential':
      return sequentialScale(min, max, interpolate, rampSteps);
    case 'quantize':
      return quantizeScale(min, max, colors);
    case 'quantile':
      return quantileScale(finite, colors);
  }
}
