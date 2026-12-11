import test from 'node:test';
import assert from 'node:assert/strict';
import {
  datasetIds,
  datasets,
} from '../../src/examples/056-visual-encoding-laboratory/datasets.ts';
import {
  itemCount,
  itemLabel,
  valueDomain,
} from '../../src/examples/056-visual-encoding-laboratory/config.ts';

test('every dataset has itemCount values inside the value domain', () => {
  for (const id of datasetIds) {
    const { values } = datasets[id];
    assert.equal(values.length, itemCount, id);
    for (const value of values) {
      assert.ok(value >= valueDomain[0] && value <= valueDomain[1], id);
    }
  }
});

test('items are labeled A, B, C and so on', () => {
  assert.deepEqual(
    Array.from({ length: 4 }, (_, i) => itemLabel(i)),
    ['A', 'B', 'C', 'D'],
  );
});
