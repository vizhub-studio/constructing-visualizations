import { extent } from 'd3-array';
import type { ColorScale } from './ColorScale';
import { quantileScale } from './quantileScale';
import { quantizeScale } from './quantizeScale';
import { sequentialScale } from './sequentialScale';
import type { ScaleKind } from './scaleKinds';

export function createColorScale(
  kind: ScaleKind,
  values: number[],
  classCount: number,
): ColorScale {
  // Callers pass a nonempty array of finite values, so the extent is defined.
  const [min, max] = extent(values) as [number, number];
  switch (kind) {
    case 'sequential':
      return sequentialScale(min, max);
    case 'quantize':
      return quantizeScale(min, max, classCount);
    case 'quantile':
      return quantileScale(values, min, max, classCount);
  }
}
