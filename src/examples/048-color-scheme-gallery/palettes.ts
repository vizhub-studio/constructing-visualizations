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

const swatches = (colors: readonly string[]) =>
  colors.map((color, i) => ({
    color,
    label: String(i + 1),
  }));
const ramp = (color: (t: number) => string) =>
  Array.from({ length: 80 }, (_, i) => color(i / 79));
const palette = (name: string, colors: readonly string[], label: string) => ({
  name,
  colors: swatches(colors),
  labels: [label, ''],
});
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
