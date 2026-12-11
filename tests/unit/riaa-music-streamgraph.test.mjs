import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRevenue } from '../../src/examples/053-riaa-music-format-streamgraph/parseRevenue.ts';
import { prepareMusic } from '../../src/examples/053-riaa-music-format-streamgraph/musicModel.ts';

const row = (format, year, revenue) =>
  parseRevenue({ format, group: 'Disc', year, revenue });

test('keeps the source row and accepts a recorded zero', () => {
  const raw = { format: 'CD', group: 'Disc', year: '1973-01-01', revenue: '0' };
  assert.deepEqual(parseRevenue(raw), {
    raw, format: 'CD', group: 'Disc', year: 1973, revenue: 0,
  });
  assert.throws(() => row('CD', '1999-02-01', '12'), /year/);
  assert.throws(() => row('CD', '1999-01-01', ''), /revenue/);
});

test('stack thickness equals revenue and years are sorted', () => {
  const model = prepareMusic([
    row('CD', '2000-01-01', '20'),
    row('CD', '1999-01-01', '5'),
    row('LP', '2000-01-01', '0'),
    row('LP', '1999-01-01', '7'),
  ]);
  assert.deepEqual(model.years.map((d) => d.year), [1999, 2000]);
  const cd = model.layers.find((layer) => layer.key === 'CD');
  for (const [i, expected] of [5, 20].entries()) {
    assert.ok(Math.abs(cd[i][1] - cd[i][0] - expected) < 1e-9);
  }
  assert.throws(() => prepareMusic([
    row('CD', '1999-01-01', '5'), row('LP', '2000-01-01', '7'),
  ]), /Incomplete/);
});
