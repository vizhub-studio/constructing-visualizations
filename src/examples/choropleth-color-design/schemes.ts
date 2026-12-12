import { interpolateBlues, interpolateViridis } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { divergingScheme } from './divergingScheme.ts';
import { quantileScheme } from './quantileScheme.ts';
import { sequentialScheme } from './sequentialScheme.ts';

export type SchemeId = 'sequential' | 'viridis' | 'quantile' | 'diverging';

export const schemeIds: SchemeId[] = [
  'sequential',
  'viridis',
  'quantile',
  'diverging',
];

export const schemeLabels: Record<SchemeId, string> = {
  sequential: 'Sequential, one hue (Blues)',
  viridis: 'Sequential, many hues (Viridis)',
  quantile: 'Classed, five quantiles (Blues)',
  diverging: 'Diverging around the median (RdBu)',
};

export function createScheme(id: SchemeId, values: number[]): Scheme {
  switch (id) {
    case 'sequential':
      return sequentialScheme(interpolateBlues);
    case 'viridis':
      return sequentialScheme(interpolateViridis);
    case 'quantile':
      return quantileScheme(values);
    case 'diverging':
      return divergingScheme(values);
  }
}
