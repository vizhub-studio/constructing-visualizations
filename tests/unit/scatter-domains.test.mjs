import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const examples = [
  "007-scatterplot-basic",
  "008-scatter-plot",
  "011-tooltips",
  "012-vanilla-tooltips",
  "013-interactive-color-legend",
  "014-scatter-plot-with-menus",
  "015-scatter-plot-explorer"
];
const x = (d) => d.x;
const y = (d) => d.y;
for (const example of examples) {
  test(example + ': joint finite domains and missing data', async () => {
    const source = await readFile(
      'src/examples/' + example + '/getDomains.ts', 'utf8',
    );
    const js = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext },
    }).outputText;
    const url = import.meta.resolve('d3-array');
    const { getDomains } = await import(
      'data:text/javascript,' + encodeURIComponent(
        js.replace(/(['"])d3-array\1/, JSON.stringify(url)),
      )
    );
    assert.equal(getDomains(null, x, y), null);
    assert.equal(getDomains([], x, y), null);
    assert.equal(getDomains([{ x: NaN, y: 2 }], x, y), null);
    assert.deepEqual(getDomains([
      { x: 4, y: 9 }, { x: 2, y: 12 },
      { x: Infinity, y: -99 }, { x: -100, y: NaN },
    ], x, y), { xDomain: [2 - .06, 4 + .06], yDomain: [9 - .09, 12 + .09] });
    assert.deepEqual(getDomains([{ x: 4, y: 9 }], x, y),
      { xDomain: [4 - .12, 4 + .12], yDomain: [9 - .27, 9 + .27] });
  });
}
