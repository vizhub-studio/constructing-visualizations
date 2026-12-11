import test from 'node:test';
import assert from 'node:assert/strict';
import { scaleLinear } from 'd3-scale';
import { toBounds, toPixels } from '../../src/examples/038-scatterplot-matrix/brushCoordinates.ts';
import { matrixSummary } from '../../src/examples/038-scatterplot-matrix/matrixSummary.ts';

test('matrix brush bounds round-trip across viewport scales', () => {
  const x = scaleLinear().domain([0, 10]).range([10, 90]);
  const y = scaleLinear().domain([0, 20]).range([10, 90]);
  const box = [[26, 26], [74, 74]];
  const bounds = toBounds(box, x, y, 100);
  assert.deepEqual(bounds, [[2, 4], [8, 16]]);
  assert.deepEqual(toPixels(bounds, x, y, 100), box);
});
test('matrix accessible summary retains matching counts', () => {
  assert.equal(matrixSummary(undefined, ''), 'Loading county indicators…');
  assert.equal(matrixSummary(undefined, 'error'), '');
  assert.match(matrixSummary({counties: [{}], acsOnly: ['a'], cdcOnly: []}, ''),
    /1 counties matched.*1 ACS-only, 0 CDC-only/);
});
