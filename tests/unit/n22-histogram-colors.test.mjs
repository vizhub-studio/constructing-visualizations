import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dirs = [
  '022-histogram-with-brushing',
  '023-crossfiltered-histograms',
  '024-crossfiltering-records-table',
];
test('histograms share grayscale marks and identical implementation', async () => {
  const sources = dirs.map(dir => readFileSync(new URL('../../src/examples/' + dir + '/Histogram.tsx', import.meta.url), 'utf8'));
  for (const [index, dir] of dirs.entries()) {
    assert.equal(sources[index], sources[0]);
    const config = await import('../../src/examples/' + dir + '/histogramConfig.ts');
    assert.equal(config.baselineColor, '#d0d0d0');
    assert.equal(config.selectedColor, '#000');
    assert.match(sources[index], /color: baselineColor/);
    assert.match(sources[index], /color: selectedColor/);
  }
});
