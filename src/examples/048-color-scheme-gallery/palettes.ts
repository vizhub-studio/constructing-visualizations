import {
  schemeCategory10,
  schemeSet3,
  schemePastel1,
  schemeBlues,
  interpolateViridis,
  interpolatePlasma,
  schemeRdBu,
  schemePiYG,
  schemeSpectral,
} from 'd3-scale-chromatic';

import { palette, ramp } from './paletteSwatches';

export const families = [
  {
    name: 'Categorical',
    description: 'Distinct colors for unordered groups.',
    palettes: [
      palette('schemeCategory10', schemeCategory10, '10 categories'),
      palette('schemeSet3', schemeSet3, '12 categories'),
      palette('schemePastel1', schemePastel1, '9 categories'),
    ],
  },
  {
    name: 'Sequential',
    description: 'Ordered colors from low to high values.',
    palettes: [
      palette('schemeBlues[7]', schemeBlues[7], '7 classes'),
      palette('interpolateViridis', ramp(interpolateViridis), 'Continuous'),
      palette('interpolatePlasma', ramp(interpolatePlasma), 'Continuous'),
    ],
  },
  {
    name: 'Diverging',
    description: 'Two directions around a meaningful reference.',
    palettes: [
      palette('schemeRdBu[7]', schemeRdBu[7], '7 classes'),
      palette('schemePiYG[7]', schemePiYG[7], '7 classes'),
      palette('schemeSpectral[7]', schemeSpectral[7], '7 classes'),
    ],
  },
];
