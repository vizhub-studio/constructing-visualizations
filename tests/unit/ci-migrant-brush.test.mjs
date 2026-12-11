import test from 'node:test';
import assert from 'node:assert/strict';
import { scaleUtc } from 'd3-scale';
import { dateBrushRange } from '../../src/examples/052-migrant-deaths-explorer/dateBrushRange.ts';
import { matchesDate } from '../../src/examples/052-migrant-deaths-explorer/dates.ts';

test('time brush rounds to UTC day boundaries and clears', () => {
  const start = Date.UTC(2019, 0, 1);
  const day = 86400000;
  const x = scaleUtc().domain([start, start + 4 * day]).range([0, 400]);
  const range = dateBrushRange(x, [25, 175]);
  assert.deepEqual(range, [start, start + 2 * day]);
  assert.equal(matchesDate(start, range), true);
  assert.equal(matchesDate(start + 2 * day, range), false);
  assert.deepEqual(dateBrushRange(x, [100, 200]), [start + day, start + 2 * day]);
  assert.equal(dateBrushRange(x, null), null);
});
