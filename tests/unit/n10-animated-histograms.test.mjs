// N10: the N1 transition pattern ported to 022 and 024. Each example is
// self-contained, so the same checks run against each copy and against 023.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const numeric = text => (text?.trim() ? Number(text) : NaN);
const data = csvParse(await read('public/datasets/palmer-penguins/penguins.csv'), row => ({
  ...row,
  bill_length_mm: numeric(row.bill_length_mm),
  bill_depth_mm: numeric(row.bill_depth_mm),
  flipper_length_mm: numeric(row.flipper_length_mm),
  body_mass_g: numeric(row.body_mass_g),
}));

const examples = ['022-histogram-with-brushing', '024-crossfiltering-records-table'];
// Every module of the shared histogram family (N47 split Histogram.tsx and renderMarks.ts into these).
const moduleFiles = [
  'transitions.ts', 'bins.ts', 'binGeometry.ts', 'enterAndUpdate.ts', 'exitAndSnap.ts', 'renderMarks.ts',
  'usePrefersReducedMotion.ts', 'plotStyle.ts', 'config.ts', 'useFilters.ts', 'useHistogramScales.ts',
  'useBaselineLayer.ts', 'useSelectedLayer.ts', 'useBinLayers.ts', 'useAxes.ts', 'useBrushBehavior.ts',
  'useBrushSync.ts', 'useBrush.ts', 'HistogramLabels.tsx', 'HistogramPlot.tsx', 'Histogram.tsx', 'HistogramPanel.tsx',
];

for (const example of examples) {
  const base = `../../src/examples/${example}/`;
  const { histogramBins, selectedBins } = await import(base + 'bins.ts');
  const transitions = await import(base + 'transitions.ts');
  const { attributes, matches } = await import(base + 'config.ts');
  const keys = bins => bins.map(transitions.binKey);

  test(`${example}: reference timing and reduced motion`, () => {
    assert.deepEqual(transitions.standardMotion, { enterDuration: 750, enterStagger: 40, updateDuration: 70 });
    assert.equal(transitions.motionTiming(true), null);
    assert.equal(transitions.enterDelay(19, transitions.standardMotion), 760);
  });

  test(`${example}: stable keys across filters, including an empty selection`, () => {
    for (const attribute of attributes) {
      const { generator, baseline } = histogramBins(data, attribute.value);
      assert.equal(new Set(keys(baseline)).size, baseline.length);
      for (const filters of [{}, { body_mass_g: [3500, 4500] }, { body_mass_g: [0, 1] }]) {
        const filteredData = data.filter(row => matches(row, filters));
        const selected = selectedBins(generator, filteredData, attribute.value);
        assert.deepEqual(keys(selected), keys(baseline), `${attribute.key} ${JSON.stringify(filters)}`);
        selected.forEach((bin, i) => assert.ok(bin.length <= baseline[i].length));
      }
    }
  });

  test(`${example}: shared modules match 023 except explicit single-chart layout`, async () => {
    for (const file of moduleFiles) {
      const actual = await read(`src/examples/${example}/${file}`);
      let expected = await read(`src/examples/023-crossfiltered-histograms/${file}`);
      // The single chart fills its container; the small multiples use compact
      // panels. Require exact copies apart from these explicit layout classes.
      if (example === '022-histogram-with-brushing') {
        if (file === 'Histogram.tsx') {
          expected = expected.replace('min-h-[160px]', 'min-h-[180px]');
        }
        if (file === 'HistogramPanel.tsx') {
          expected = expected.replace('flex flex-col min-h-[190px]', 'flex h-full flex-col min-h-[200px]');
        }
      }
      assert.equal(actual, expected, file);
    }
  });
}
