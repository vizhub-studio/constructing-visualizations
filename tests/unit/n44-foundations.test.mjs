import test from 'node:test';
import assert from 'node:assert/strict';
import { filterRows } from '../../src/examples/008-scatter-plot/config.ts';
import { scalesForSize } from '../../src/examples/009-clickable-circles/scales.ts';
import { channels } from '../../src/examples/025-labeled-marks-and-channels/channelConfig.ts';

test('scatter filtering preserves null and finite row identity', () => {
  const valid = {bill_length_mm:40,bill_depth_mm:18};
  const invalid = {bill_length_mm:NaN,bill_depth_mm:18};
  const all = [valid,invalid];
  assert.equal(filterRows(null),null);
  assert.deepEqual(filterRows([]),[]);
  assert.deepEqual(filterRows(all),[valid]);
  assert.equal(all.length,2);
});
test('clickable circle scales preserve the original geometry', () => {
  assert.equal(scalesForSize(0,500),null);
  const {xScale,yScale}=scalesForSize(480,250);
  assert.equal(xScale(132),66);
  assert.equal(yScale(391),195.5);
});
test('all eight channel panels retain their order',()=>{
  assert.deepEqual(channels,['X position','Y position','Size (area)','Length','Shape','Hue','Lightness','Saturation']);
});
