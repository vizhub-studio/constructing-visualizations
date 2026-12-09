import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import ts from 'typescript';
import vm from 'node:vm';
for (const dir of ["007-scatterplot-basic","008-scatter-plot","011-tooltips","012-vanilla-tooltips","013-interactive-color-legend","014-scatter-plot-with-menus","015-scatter-plot-explorer"]) test(dir + ' finite paired domains', () => {
  const source = readFileSync(new URL('../../src/examples/' + dir + '/useScales.ts', import.meta.url), 'utf8');
  const js = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
  const context = {exports:{}, require: name => ({react:{useMemo: fn=>fn()}, 'd3-array':{extent}, 'd3-scale':{scaleLinear}}[name])};
  vm.runInNewContext(js, context);
  const run = data => context.exports.useScales({data,width:100,height:100,margin:{left:10,right:10,top:10,bottom:10},xValue:d=>d.x,yValue:d=>d.y});
  for (const data of [null, [], [{x:NaN,y:2}], [{x:1,y:Infinity}], [{x:1,y:NaN},{x:NaN,y:2}]]) assert.equal(run(data),null);
  const one = run([{x:1,y:2}]); assert.ok(Number.isFinite(one.xScale(1))); assert.equal(one.xScale(1),50);
  const two = run([{x:1,y:2},{x:3,y:2},{x:Infinity,y:99}]); assert.deepEqual([...two.xScale.domain()],[1,3]); assert.deepEqual([...two.yScale.domain()],[2,2]);
});
