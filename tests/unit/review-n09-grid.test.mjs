import test from 'node:test';
import assert from 'node:assert/strict';
import { makeLookup } from '../../src/examples/041-quantized-voronoi-tooltip/grid.ts';
import { matchesFilters } from '../../src/examples/039-parallel-coordinates-with-brushing/openRouterModels.ts';
test('invalid or empty grids and clipped boundary cells', () => {
  const point = (x,y) => ({x,y,date:'2024',series:'A',value:1,color:'black'});
  const a=point(1,1),b=point(9,9);
  for (const size of [0,-1,NaN,Infinity]) assert.equal(makeLookup([a],10,10,size)(1,1),null);
  assert.equal(makeLookup([],10,10,3)(1,1),null);
  const find=makeLookup([a,b],10,10,3);
  assert.equal(find(0,0),a);
  assert.equal(find(9.9,9.9),b);
  assert.equal(find(10,9),null);
});
test('independent axis filters intersect and clear', () => {
  const row = {context_length:1000,prompt_price_per_token:0.000001,completion_price_per_token:0.000002};
  assert.equal(matchesFilters(row,{context:[900,1100],input:[1,1]}),true);
  assert.equal(matchesFilters(row,{context:[900,1100],output:[3,4]}),false);
  assert.equal(matchesFilters(row,{}),true);
});
