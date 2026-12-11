import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatIncome,
  rampSwatches,
} from '../../src/examples/055-choropleth-color-design/swatches.ts';

test('income labels are rounded to thousands of dollars', () => {
  assert.equal(formatIncome(25000), '$25k');
  assert.equal(formatIncome(57499), '$57k');
});

test('a ramp has one swatch per tick, colored by the scale', () => {
  const swatches = rampSwatches((value) => 'c' + value, [25000, 50000]);
  assert.deepEqual(swatches, [
    { color: 'c25000', label: '$25k' },
    { color: 'c50000', label: '$50k' },
  ]);
});
