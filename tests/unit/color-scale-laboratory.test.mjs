import test from 'node:test';
import assert from 'node:assert/strict';
import { quantizeScale } from '../../src/examples/054-color-scale-laboratory/quantizeScale.ts';
import { quantileScale } from '../../src/examples/054-color-scale-laboratory/quantileScale.ts';

const values = [1, 2, 3, 4, 5, 6, 7, 8, 90];
const classCount = 3;
const countPerClass = ({ color, legend }) =>
  legend.colors.map(
    (swatch) => values.filter((value) => color(value) === swatch).length,
  );

test('quantize cuts the range into equal widths', () => {
  const scale = quantizeScale(1, 90, classCount);
  const { edges } = scale.legend;
  assert.equal(edges.length, classCount + 1);
  for (let i = 1; i < edges.length; i++) {
    assert.ok(Math.abs(edges[i] - edges[i - 1] - 89 / 3) < 1e-9);
  }
  assert.deepEqual(countPerClass(scale), [8, 0, 1]);
});

test('quantile puts the same number of values in every class', () => {
  const scale = quantileScale(values, 1, 90, classCount);
  const { edges } = scale.legend;
  assert.equal(edges.length, classCount + 1);
  assert.equal(edges[0], 1);
  assert.equal(edges[classCount], 90);
  assert.deepEqual(countPerClass(scale), [3, 3, 3]);
});
