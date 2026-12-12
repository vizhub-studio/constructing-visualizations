import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { filterRows } from '../../src/examples/tooltips/config.ts';
import { pointRect } from '../../src/examples/tooltips/useVirtualReference.ts';
import { toViewportPoint } from '../../src/examples/vanilla-tooltips/toViewportPoint.ts';

const dir = 'src/examples/';
const read = (path) => readFileSync(dir + path, 'utf8');

test('011 and 012 share every file except the tooltip contrast', () => {
  const shared = [
    'Axes.tsx', 'config.ts', 'DataStatus.tsx', 'Labels.tsx', 'margin.ts',
    'Marks.tsx', 'parseMeasurement.ts', 'PenguinTooltipContent.tsx',
    'renderAxes.ts', 'renderMarks.ts', 'ScatterLayers.tsx',
    'useDimensions.ts', 'usePenguinScatter.ts', 'useDataset.ts', 'PenguinRow.ts',
    'useScales.ts', 'useVoronoiToggle.ts', 'voronoiCells.ts',
  ];
  for (const file of shared) {
    assert.equal(read('vanilla-tooltips/' + file), read('tooltips/' + file), file);
  }
});

test('the V-key hook is identical in 010, 011 and 012', () => {
  const hook = read('hovering/useVoronoiToggle.ts');
  assert.equal(read('tooltips/useVoronoiToggle.ts'), hook);
  assert.equal(read('vanilla-tooltips/useVoronoiToggle.ts'), hook);
});

test('004 introduces the same useDimensions every later example copies', () => {
  const hook = read('responsive-pseudo-scatter-plot/useDimensions.ts');
  const copies = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .map((name) => name + '/useDimensions.ts')
    .filter((path) => existsSync(dir + path));
  assert.ok(copies.length >= 44);
  assert.match(hook, /useState<Dimensions \| null>\(null\)/);
  for (const path of copies) assert.equal(read(path), hook, path);
  assert.ok(!read('responding-to-resize/RespondingToResize.tsx').includes('ResizeObserver'));
});

test('the penguin loader and status match Example 008', () => {
  for (const file of ['useDataset.ts', 'PenguinRow.ts', 'parseMeasurement.ts', 'DataStatus.tsx']) {
    for (const example of ['tooltips', 'vanilla-tooltips']) {
      assert.equal(read(example + '/' + file), read('scatter-plot/' + file), example + '/' + file);
    }
  }
});

test('filterRows keeps null, drops unplaceable rows and keeps zero', () => {
  const zero = { bill_length_mm: 0, bill_depth_mm: 18 };
  const missing = { bill_length_mm: NaN, bill_depth_mm: 18 };
  assert.equal(filterRows(null), null);
  assert.deepEqual(filterRows([zero, missing]), [zero]);
});

test('pointRect is a zero-size rectangle at the point', () => {
  assert.deepEqual(pointRect(30, 40), {
    x: 30, y: 40, left: 30, top: 40, right: 30, bottom: 40, width: 0, height: 0,
  });
});

test('toViewportPoint applies the screen matrix and handles an unrendered SVG', () => {
  globalThis.DOMPoint ??= class {
    constructor(x, y) { this.x = x; this.y = y; }
    matrixTransform({ a, b, c, d, e, f }) {
      return { x: a * this.x + c * this.y + e, y: b * this.x + d * this.y + f };
    }
  };
  const svg = (matrix) => ({ getScreenCTM: () => matrix });
  const identity = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  assert.deepEqual(toViewportPoint(svg(identity), 5, 7), { x: 5, y: 7 });
  assert.deepEqual(toViewportPoint(svg({ ...identity, e: 100, f: 20 }), 5, 7), { x: 105, y: 27 });
  assert.equal(toViewportPoint(svg(null), 5, 7), null);
});
