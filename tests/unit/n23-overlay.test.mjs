import test from 'node:test';
import assert from 'node:assert/strict';
import { makeLookup } from '../../src/examples/041-quantized-voronoi-tooltip/grid.ts';
import { overlayCells } from '../../src/examples/041-quantized-voronoi-tooltip/renderOverlay.ts';
const points = [{ x: 1, y: 1, color: 'red' }, { x: 22, y: 19, color: 'blue' }];
test('overlay covers clipped cells and agrees with lookup at centers', () => {
  for (const size of [4, 12, 40]) {
    const cells = overlayCells(points, 31, 23, size);
    const lookup = makeLookup(points, 31, 23, size);
    assert.equal(cells.length, Math.ceil(31 / size) * Math.ceil(23 / size));
    for (const c of cells) assert.equal(c.sample, lookup(c.x + c.width / 2, c.y + c.height / 2));
  }
});
