import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const dirs = ["022-histogram-with-brushing","023-crossfiltered-histograms","024-crossfiltering-records-table"];
test('histograms share grayscale marks and identical implementation', () => {
  const sources = dirs.map(dir => readFileSync(new URL('../../src/examples/' + dir + '/Histogram.tsx', import.meta.url), 'utf8'));
  for (const source of sources) { assert.equal(source, sources[0]); assert.match(source, /baselineColor = '#d0d0d0'/); assert.match(source, /selectedColor = '#000'/); }
});
