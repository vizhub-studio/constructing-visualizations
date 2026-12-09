import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dir = 'src/examples/';
const read = (path) => readFileSync(dir + path, 'utf8');

const menus = '014-scatter-plot-with-menus';
const explorer = '015-scatter-plot-explorer';
const bars = '016-species-bar-chart';
const linked = '017-scatter-plot-and-bar-chart';
const brushed = '018-brush-scatter-to-bars';

function sameAs(reference, examples, files) {
  for (const file of files) {
    for (const example of examples) {
      assert.equal(
        read(example + '/' + file),
        read(reference + '/' + file),
        example + '/' + file,
      );
    }
  }
}

test('the menu examples share the column definitions of 014', () => {
  sameAs(
    menus,
    [explorer, linked, brushed],
    ['columns.ts', 'filterRows.ts', 'EncodingMenu.tsx', 'useEncodingState.ts'],
  );
  sameAs(menus, [explorer], ['Axes.tsx', 'Labels.tsx']);
});

test('the bar examples share the measures of 016', () => {
  sameAs(
    bars,
    [linked, brushed],
    ['measures.ts', 'formats.ts', 'MeasureMenu.tsx', 'useMeasureState.ts'],
  );
});

test('017 and 018 share every file that is not about the brush', () => {
  sameAs(
    linked,
    [brushed],
    [
      'speciesDatum.ts',
      'Labels.tsx',
      'ScatterAxes.tsx',
      'BarChartAxes.tsx',
      'CoordinatedHeader.tsx',
      'useScatterScales.ts',
      'useBarScales.ts',
      'useAggregatedData.ts',
      'renderScatterAxes.ts',
      'renderBarChartAxes.ts',
    ],
  );
});

test('015 reuses the tooltip and V-key modules of 012', () => {
  sameAs(
    '012-vanilla-tooltips',
    [explorer],
    [
      'Tooltip.tsx',
      'toViewportPoint.ts',
      'useVoronoiToggle.ts',
      'cellPointers.ts',
    ],
  );
});
