import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMeasurement as summary } from '../../src/examples/006-loading-and-summarizing-data/parseMeasurement.ts';
import { parseMeasurement as scatter } from '../../src/examples/007-scatterplot-basic/parseMeasurement.ts';
import { parseMeasurement as axes } from '../../src/examples/008-scatter-plot/parseMeasurement.ts';

for (const parse of [summary, scatter, axes]) {
  test('missing measurements remain missing; zero is valid', () => {
    assert.ok(Number.isNaN(parse('')));
    assert.ok(Number.isNaN(parse('  ')));
    assert.ok(Number.isNaN(parse(undefined)));
    assert.ok(Number.isNaN(parse('NA')));
    assert.equal(parse('0'), 0);
    assert.equal(parse('42.5'), 42.5);
  });
}
