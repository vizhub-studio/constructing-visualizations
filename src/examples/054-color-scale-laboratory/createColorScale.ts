import { extent } from 'd3-array';
import type { ColorScale } from './ColorScale';
import { rampSteps } from './config';
import { paletteColors, paletteInterpolator } from './palettes';
import { quantileScale } from './quantileScale';
import { quantizeScale } from './quantizeScale';
import { sequentialScale } from './sequentialScale';
import type { ScaleChoice } from './types';

export function createColorScale(
  values: number[],
  { kind, classCount, palette }: ScaleChoice,
): ColorScale {
  // Callers pass a nonempty array of finite values, so the extent is defined.
  const [min, max] = extent(values) as [number, number];
  const interpolate = paletteInterpolator(palette);
  const colors = paletteColors(palette, classCount);
  switch (kind) {
    case 'sequential':
      return sequentialScale(min, max, interpolate, rampSteps);
    case 'quantize':
      return quantizeScale(min, max, colors);
    case 'quantile':
      return quantileScale(values, colors);
  }
}
