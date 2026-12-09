import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';
test('keyboard navigation is bounded and dismissible',()=>{
 const source=readFileSync(new URL('../../src/examples/051-accessible-scatter-plot/navigation.ts',import.meta.url),'utf8');
 const ctx={exports:{}};vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,ctx);
 const next=ctx.exports.nextIndex;
 assert.equal(next(null,'ArrowRight',3),0);assert.equal(next(null,'ArrowLeft',3),2);
 assert.equal(next(0,'ArrowLeft',3),0);assert.equal(next(2,'ArrowDown',3),2);
 assert.equal(next(1,'Home',3),0);assert.equal(next(1,'End',3),2);
 assert.equal(next(1,'Escape',3),null);assert.equal(next(1,'ArrowRight',0),null);
 assert.equal(next(1,'Tab',3),1);
});
