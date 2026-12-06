import test from 'node:test';
import assert from 'node:assert/strict';
import { changedIds, selectedCountyIds } from '../../src/examples/038-scatterplot-matrix/selection.ts';

test('diff updates only changed FIPS', () => {
  assert.deepEqual(changedIds(new Set(['001','002']), new Set(['002','003'])),
    {removed:['001'],added:['003']});
  assert.deepEqual(changedIds(new Set(['001']),new Set(['001'])),{removed:[],added:[]});
});
test('selection is inclusive and independent of viewport dimensions', () => {
  const rows = [{fips:'001',a:1,b:1},{fips:'002',a:2,b:2},{fips:'003',a:3,b:3}];
  const cells = [{i:0,j:1,points:rows,x:{value:r=>r.a},y:{value:r=>r.b}}];
  assert.deepEqual([...selectedCountyIds(cells,{i:0,j:1,bounds:[[1,1],[2,2]]})],['001','002']);
  assert.equal(selectedCountyIds(cells,null),null);
});
