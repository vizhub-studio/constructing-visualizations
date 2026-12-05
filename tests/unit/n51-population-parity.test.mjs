import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { treemap, pack } from 'd3-hierarchy';
import { buildTreemapModel, parsePopulation } from '../../src/examples/037-treemap/treemapModel.ts';
import { buildPopulationModel } from '../../src/examples/045-circle-packing/populationModel.ts';
const read = path => readFileSync(new URL('../../'+path,import.meta.url),'utf8');
test('population model modules are independent identical local copies',()=>{
  for(const file of ['population.ts','populationTypes.ts','populationByCode.ts','keptAncestors.ts','buildPopulationHierarchy.ts']){
    assert.equal(read('src/examples/037-treemap/'+file),read('src/examples/045-circle-packing/'+file));
  }
  const population=csvParse(read('public/datasets/un-wpp-2024/un_wpp_2024.csv'),parsePopulation);
  const hierarchy=csvParse(read('public/datasets/un-m49/un_m49_hierarchy.csv'));
  const t=buildTreemapModel(population,hierarchy),p=buildPopulationModel(population,hierarchy);
  assert.equal(t.root.value,p.root.value);
  assert.deepEqual(t.missing,p.missing);
  assert.deepEqual(t.root.descendants().map(n=>n.data.id),p.root.descendants().map(n=>n.data.id));
  const rectangles=treemap().size([900,600]).paddingOuter(3).paddingTop(n=>n.depth<=1?20:2).paddingInner(2)(t.root.copy());
  for(const node of rectangles.descendants()) if(node.parent){
    assert.ok(node.x0>=node.parent.x0-1e-6 && node.x1<=node.parent.x1+1e-6);
    assert.ok(node.y0>=node.parent.y0-1e-6 && node.y1<=node.parent.y1+1e-6);
  }
  const circles=pack().size([900,600]).padding(5)(p.root.copy());
  assert.equal(circles.leaves().length,rectangles.leaves().length);
});
