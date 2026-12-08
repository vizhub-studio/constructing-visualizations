import test from 'node:test';
import assert from 'node:assert/strict';
import { date } from '../../src/examples/030-simple-line-chart/config.ts';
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
