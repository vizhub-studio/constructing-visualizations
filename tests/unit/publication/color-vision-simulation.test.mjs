import test from 'node:test';
import assert from 'node:assert/strict';
import { rgb } from 'd3-color';
import { simulate } from '../../../src/examples/049-color-vision-simulation/simulate.ts';

test('simulation keeps original and neutral colors, transforms primaries', () => {
  assert.equal(simulate('#e41a1c', 'Original'), '#e41a1c');
  assert.equal(simulate('#ff0000', 'Protanopia'), '#6d5f00');
  for (const vision of ['Protanopia', 'Deuteranopia', 'Tritanopia']) {
    const c = rgb(simulate('#808080', vision));
    assert.ok(Math.abs(c.r - c.g) <= 1 && Math.abs(c.g - c.b) <= 1);
  }
});
