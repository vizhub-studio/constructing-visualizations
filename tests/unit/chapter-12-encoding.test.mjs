import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPosition } from '../../src/examples/056-visual-encoding-laboratory/renderPosition.ts';
import { renderLength } from '../../src/examples/056-visual-encoding-laboratory/renderLength.ts';
import { renderArea } from '../../src/examples/056-visual-encoding-laboratory/renderArea.ts';
import { renderLightness } from '../../src/examples/056-visual-encoding-laboratory/renderLightness.ts';
import { layout } from '../../src/examples/056-visual-encoding-laboratory/layout.ts';

const values = [0, 25, 50, 100];
function marks(render) {
  const attrs = {};
  const selection = {
    selectAll: () => selection,
    data: (data) => {
      assert.deepEqual(data, values);
      return selection;
    },
    join: () => selection,
    attr: (name, value) => {
      attrs[name] = values.map((d, i) =>
        typeof value === 'function' ? value(d, i) : value);
      return selection;
    },
  };
  render(selection, { values, cellWidth: 80, cellHeight: 80 });
  return attrs;
}

test('position and length share a linear scale and common baseline', () => {
  const position = marks(renderPosition);
  const length = marks(renderLength);
  assert.deepEqual(position.cy, length.y);
  assert.deepEqual(length.height, [0, 16, 32, 64]);
  assert.deepEqual(position.cx, [40, 120, 200, 280]);
  assert.ok(length.y.every((y, i) => y + length.height[i] === 72));
});

test('area rather than radius encodes value', () => {
  const { r } = marks(renderArea);
  assert.equal(r[0], 0);
  assert.ok(Math.abs(r[1] ** 2 / r[3] ** 2 - 0.25) < 1e-9);
  assert.ok(Math.abs(r[2] ** 2 / r[3] ** 2 - 0.5) < 1e-9);
});

test('lightness varies monotonically at fixed HSL hue and saturation', () => {
  const { fill } = marks(renderLightness);
  assert.deepEqual(fill, [
    'hsl(212, 60%, 94%)',
    'hsl(212, 60%, 77.75%)',
    'hsl(212, 60%, 61.5%)',
    'hsl(212, 60%, 29%)',
  ]);
});

test('minimum scrollable chart size supports all eight columns', () => {
  assert.ok(layout({ width: 400, height: 330 }, 8, 4));
  assert.equal(layout({ width: 100, height: 100 }, 8, 4), null);
});
