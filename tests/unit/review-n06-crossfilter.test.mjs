import test from 'node:test';
import assert from 'node:assert/strict';
import { matches as single } from '../../src/examples/022-histogram-with-brushing/config.ts';
import { matches as multiple } from '../../src/examples/023-crossfiltered-histograms/config.ts';
import { matches as table } from '../../src/examples/024-crossfiltering-records-table/config.ts';

for (const match of [single, multiple, table]) {
  test('inclusive boundaries, intersected ranges and clearing', () => {
    const rows = [
      { body_mass_g: 4000, bill_length_mm: 35 },
      { body_mass_g: 5000, bill_length_mm: 45 },
      { body_mass_g: 5001, bill_length_mm: 45 },
      { body_mass_g: NaN, bill_length_mm: 45 },
    ];
    assert.equal(rows.filter(row => match(row, { body_mass_g: [4000, 5000] })).length, 2);
    assert.deepEqual(rows.filter(row => match(row, { body_mass_g: [4000, 5000], bill_length_mm: [40, 50] })), [rows[1]]);
    assert.equal(rows.filter(row => match(row, {})).length, 4);
  });
}
