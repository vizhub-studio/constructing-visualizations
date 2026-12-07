import test from 'node:test';
import assert from 'node:assert/strict';
import {scaleQuantile,scaleQuantize} from 'd3-scale';
test('quantile and quantize yield different thresholds for skewed data',()=>{
 const colors=['a','b','c','d'];
 const q=scaleQuantile().domain([0,1,2,3,4,5,8,20,60,100]).range(colors);
 assert.notDeepEqual(q.quantiles(),scaleQuantize().domain([0,100]).range(colors).thresholds());
 assert.equal(q.quantiles().length,3);
});
