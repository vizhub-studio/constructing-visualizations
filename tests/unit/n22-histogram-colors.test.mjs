import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const dirs = ["022-histogram-with-brushing","023-crossfiltered-histograms","024-crossfiltering-records-table"];
const read = (dir, file) => readFileSync(new URL('../../src/examples/' + dir + '/' + file, import.meta.url), 'utf8');
test('histograms share identical grayscale mark styling', () => {
  const sources = dirs.map(dir => read(dir, 'plotStyle.ts'));
  for (const source of sources) { assert.equal(source, sources[0]); assert.match(source, /baselineColor = '#dddddd'/); assert.match(source, /selectedColor = '#000'/); }
});
