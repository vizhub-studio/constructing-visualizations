import test from 'node:test';
import assert from 'node:assert/strict';
import { colorBands } from '../../src/examples/054-color-scale-laboratory/colorBands.ts';
import { quantileScale } from '../../src/examples/054-color-scale-laboratory/quantileScale.ts';
import { quantizeScale } from '../../src/examples/054-color-scale-laboratory/quantizeScale.ts';
import { sequentialScale } from '../../src/examples/054-color-scale-laboratory/sequentialScale.ts';

const values = [1, 2, 3, 4, 5, 6, 7, 8, 90];
const colors = ['a', 'b', 'c'];
const countPerClass = ({ color }) =>
  colors.map(
    (swatch) => values.filter((value) => color(value) === swatch).length,
  );

test('quantize cuts the range into equal widths', () => {
  const scale = quantizeScale(1, 90, colors);
  const [first, second] = scale.thresholds;
  assert.equal(scale.thresholds.length, colors.length - 1);
  assert.ok(Math.abs(first - 1 - 89 / 3) < 1e-9);
  assert.ok(Math.abs(second - first - 89 / 3) < 1e-9);
  assert.deepEqual(countPerClass(scale), [8, 0, 1]);
});

test('quantile puts the same number of values in every class', () => {
  const scale = quantileScale(values, colors);
  assert.equal(scale.thresholds.length, colors.length - 1);
  assert.deepEqual(countPerClass(scale), [3, 3, 3]);
});

test('a sequential scale is sliced into equal steps', () => {
  const scale = sequentialScale(0, 10, (t) => 'c' + t, 5);
  assert.equal(scale.colors.length, 5);
  assert.deepEqual(scale.thresholds, [2, 4, 6, 8]);
  assert.equal(scale.colors[0], 'c0.1');
});

test('bands stretch the first and last class to the domain', () => {
  const scale = { color: () => 'a', colors, thresholds: [10, 20] };
  assert.deepEqual(colorBands(scale, [0, 30]), [
    { x0: 0, x1: 10, color: 'a' },
    { x0: 10, x1: 20, color: 'b' },
    { x0: 20, x1: 30, color: 'c' },
  ]);
});
