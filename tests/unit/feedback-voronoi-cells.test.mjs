import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Delaunay } from 'd3-delaunay';
import ts from 'typescript';
import vm from 'node:vm';
for(const dir of ["011-tooltips","012-vanilla-tooltips","015-scatter-plot-explorer"]) test(dir+' retains original indices and skips empty cells',()=>{
 const source=readFileSync(new URL('../../src/examples/'+dir+'/cellPointers.ts',import.meta.url),'utf8');
 const ctx={exports:{}}; vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,ctx);
 const points=[[1,1],[1,1],[8,8]];
 for(const size of [10,20]) {
  const voronoi=Delaunay.from(points).voronoi([0,0,size,size]);
  const cells=ctx.exports.indexedCells(points,i=>voronoi.renderCell(i));
  assert.equal(cells.length,2); assert.ok(cells.some(c=>c.index===2));
  for(const c of cells) assert.equal(c.row,points[c.index]);
 }
 const events=new Map(), seen=[];const paths={on(n,fn){events.set(n,fn);return this;}};
 const listeners=new Map();ctx.window={addEventListener:(n,f)=>listeners.set(n,f),removeEventListener:n=>listeners.delete(n)};
 ctx.Node=Object;const cleanup=ctx.exports.bindCellPointers(paths,{contains:()=>false},(_,c)=>seen.push(c.index),()=>seen.push(null));
 const cell={index:2};events.get('pointerenter.cell')({pointerType:'mouse'},cell);events.get('pointerleave.cell')({pointerType:'mouse'});
 events.get('pointerup.cell')({pointerType:'touch'},cell);events.get('pointerleave.cell')({pointerType:'touch'});events.get('pointerup.cell')({pointerType:'touch'},cell);
 assert.deepEqual(seen,[2,null,2,null]);cleanup();assert.equal(listeners.size,0);
});
