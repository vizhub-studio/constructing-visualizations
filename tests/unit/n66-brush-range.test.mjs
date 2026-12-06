import test from 'node:test';
import assert from 'node:assert/strict';
import { scaleLinear, scaleLog } from 'd3-scale';
import { domainInterval } from '../../src/examples/039-parallel-coordinates-with-brushing/brushRange.ts';

test('reversed vertical brush preserves zero and maximum price', () => {
  const y = scaleLinear().domain([0,600]).range([400,40]);
  assert.deepEqual(domainInterval(y,[40,400]),[0,600]);
  assert.deepEqual(domainInterval(y,[400,40]),[0,600]);
  assert.equal(domainInterval(y,[399.9999,400])[0],0);
});
test('log brush preserves exact domain endpoints', () => {
  const y = scaleLog().domain([1000,10000000]).range([400,40]);
  assert.deepEqual(domainInterval(y,[40,400]),[1000,10000000]);
  const result = domainInterval(y,[y(10000),y(100000)]);
  assert.ok(Math.abs(result[0]-10000)<1e-8);
  assert.ok(Math.abs(result[1]-100000)<1e-8);
});
