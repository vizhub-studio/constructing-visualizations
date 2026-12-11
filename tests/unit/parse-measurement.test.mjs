import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMeasurement } from
  '../../src/examples/006-loading-and-summarizing-data/parseMeasurement.ts';

test('preserve measured zero and distinguish missing values', () => {
  assert.equal(parseMeasurement('0'), 0);
  assert.equal(parseMeasurement('39.1'), 39.1);
  for (const value of ['', '  ', 'NA', undefined]) {
    assert.ok(Number.isNaN(parseMeasurement(value)));
  }
});
