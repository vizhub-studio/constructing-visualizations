import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { date, datedRows } from '../../src/examples/030-simple-line-chart/datedRows.ts';
import { parseMacroRow } from '../../src/examples/030-simple-line-chart/parseMacroRow.ts';
import { validateActivity } from '../../src/examples/032-stacked-area-and-streamgraph/validateActivity.ts';

import { series } from '../../src/examples/031-multi-line-chart/config.ts';
import { prepareModel, makeLayers } from '../../src/examples/032-stacked-area-and-streamgraph/model.ts';

test('UTC parsing and separate series values retain missing observations', () => {
  assert.equal(date({date:'2024-01-01'}).toISOString(), '2024-01-01T00:00:00.000Z');
  assert.ok(Number.isNaN(+date({date:'invalid'})));
  assert.ok(Number.isNaN(series[0].value({fed_funds_rate:NaN})));
  assert.equal(series[1].value({treasury_10y:4}), 4);
});
test('stack offsets preserve thickness and missing tiers contribute zero', () => {
  const model = prepareModel([
    {minute_of_day:1, tier_code:'b', tier_label:'B', share:0.4},
    {minute_of_day:0, tier_code:'a', tier_label:'A', share:1},
    {minute_of_day:1, tier_code:'a', tier_label:'A', share:0.6},
  ]);
  assert.deepEqual(model.keys,['a','b']);
  assert.deepEqual(model.minutes.map(row => row.minute),[0,1]);
  const normal = makeLayers(model,false), stream = makeLayers(model,true);
  assert.equal(normal[1][0][1]-normal[1][0][0],0);
  for (let i=0;i<2;i++) for (let j=0;j<2;j++)
    assert.ok(Math.abs((normal[i][j][1]-normal[i][j][0])-(stream[i][j][1]-stream[i][j][0]))<1e-10);
});

test('dated rows sort a copy and keep the real FRED gaps', () => {
  const source = readFileSync(new URL('../../public/datasets/fred-macro/fred_macro.csv', import.meta.url), 'utf8');
  const rows = csvParse(source, parseMacroRow).reverse();
  const sorted = datedRows([...rows, {date: 'invalid'}]);
  assert.equal(rows[0].date, '2026-01-01');
  assert.equal(sorted[0].date, '2000-01-01');
  const unemploymentGap = sorted.findIndex(row => row.date === '2025-10-01');
  assert.ok(Number.isNaN(sorted[unemploymentGap].unemployment_rate));
  assert.ok(Number.isFinite(sorted[unemploymentGap - 1].unemployment_rate));
  assert.ok(Number.isFinite(sorted[unemploymentGap + 1].unemployment_rate));
  assert.ok(Number.isNaN(sorted.at(-1).treasury_10y));
  assert.ok(Number.isFinite(sorted.at(-2).treasury_10y));
});

test('activity validation requires one full diary with unique tier buckets', () => {
  const diary = Array.from({length: 1440}, (_, minute_of_day) =>
    ({minute_of_day, tier_code: '01', share: 1}));
  assert.equal(validateActivity(diary), diary);
  assert.throws(() => validateActivity(diary.slice(1)), /Incomplete/);
  assert.throws(() => validateActivity([...diary, diary[0]]), /Invalid activity bucket/);
});

test('macro samples and repeated plot listings remain byte-identical', () => {
  const read = (dir, file) => readFileSync(
    new URL('../../src/examples/' + dir + '/' + file, import.meta.url), 'utf8');
  const simple = '030-simple-line-chart';
  const multiple = '031-multi-line-chart';
  const quantized = '041-quantized-voronoi-tooltip';
  for (const file of ['datedRows.ts', 'parseMacroRow.ts', 'useMacroDataset.ts']) {
    assert.equal(read(simple, file), read(multiple, file), file);
    assert.equal(read(simple, file), read(quantized, file), file);
  }
  for (const file of ['ColorLegend.tsx', 'useActiveSeries.tsx']) {
    assert.equal(read(multiple, file), read(quantized, file), file);
  }
});
