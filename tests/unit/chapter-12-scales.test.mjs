import test from 'node:test';
import assert from 'node:assert/strict';
import { ordinal, sequential, diverging, quantize, quantile } from '../../src/examples/047-color-scale-types/scales.ts';
import { createScheme } from '../../src/examples/055-choropleth-color-design/schemes.ts';
import { divergingDomain } from '../../src/examples/055-choropleth-color-design/incomeValues.ts';
import { quantileLegend } from '../../src/examples/055-choropleth-color-design/quantileLegend.ts';
import { quantileScale } from '../../src/examples/054-color-scale-laboratory/quantileScale.ts';
import { throttle } from '../../src/examples/054-color-scale-laboratory/throttle.ts';
import { original, alternative } from '../../src/examples/049-color-vision-simulation/data.ts';
import { simulate } from '../../src/examples/049-color-vision-simulation/simulate.ts';

test('scale types encode discrete, continuous and centered domains', () => {
  assert.equal(new Set(ordinal.domain().map(ordinal)).size, 5);
  assert.notEqual(sequential(0), sequential(100));
  assert.deepEqual(diverging.domain(), [-1, 0, 1]);
  assert.deepEqual(quantize.thresholds(), [25, 50, 75]);
  assert.notDeepEqual(quantile.quantiles(), quantize.thresholds());
});

test('quantile ties never invent boundaries or split equal values', () => {
  const scale = quantileScale([2, 2, 2, 2], ['a', 'b', 'c']);
  assert.deepEqual(scale.thresholds, [2, 2]);
  assert.equal(scale.color(2), 'c');
  assert.deepEqual(quantileLegend(['a', 'b', 'c'], [2, 2]), [
    { color: 'a', label: '< $2' },
    { color: 'c', label: '≥ $2' },
  ]);
});

test('income schemes use a fixed sequential domain and an observed midpoint', () => {
  const values = [40000, 60000, 90000];
  for (const id of ['sequential', 'viridis']) {
    const { color } = createScheme(id, values);
    assert.equal(color(1000), color(25000));
    assert.equal(color(200000), color(125000));
  }
  const { color, legend } = createScheme('diverging', values);
  assert.equal(legend[2].color, color(60000));
  assert.match(legend[2].label, /Median/);
  assert.deepEqual(divergingDomain([200000, NaN], [25000, 125000]),
    [25000, 200000, 200001]);
  assert.deepEqual(divergingDomain([], [25000, 125000]),
    [25000, 75000, 125000]);
});

test('quantile legend matches colors at exact thresholds', () => {
  const { color, legend } = createScheme('quantile', [10, 20, 30, 40, 50, 60]);
  assert.equal(legend.length, 5);
  for (const swatch of legend.slice(1)) {
    const lower = Number(swatch.label.match(/\$(\d+(?:\.\d+)?)/)[1]);
    assert.equal(color(lower), swatch.color);
  }
});

test('brush throttling coalesces and flushes final selection', async () => {
  const seen = [];
  const update = throttle((value) => seen.push(value), 20);
  update(1);
  update(2);
  update(3);
  update.flush(4);
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.deepEqual(seen, [1, 4]);
  update(5);
  update(6);
  update.cancel();
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.deepEqual(seen, [1, 4, 5]);
});

test('original vision preserves both palettes and simulations produce colors', () => {
  for (const palette of [original, alternative]) {
    assert.deepEqual(palette.map((color) => simulate(color, 'Original')), palette);
    for (const color of palette) {
      assert.match(simulate(color, 'Deuteranopia'), /^#[0-9a-f]{6}$/);
    }
  }
});
