import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {rgb} from 'd3-color';
const root='src/examples/049-color-vision-simulation/';
const load = async (name,replace={})=>{
 let code=ts.transpileModule(readFileSync(root+name+'.ts','utf8'),{
   compilerOptions:{module:ts.ModuleKind.ESNext}
 }).outputText;
 for(const [a,b] of Object.entries(replace))code=code.replace(a,b);
 return 'data:text/javascript;base64,'+Buffer.from(code).toString('base64');
};
test('simulation keeps original and neutral colors, transforms primaries',async()=>{
 const matrix=await load('matrices');
 const {simulate}=await import(await load('simulate',{
   "'./matrices'":JSON.stringify(matrix),
   '"./matrices"':JSON.stringify(matrix),
   "'d3-color'":JSON.stringify(import.meta.resolve('d3-color')),
   '"d3-color"':JSON.stringify(import.meta.resolve('d3-color')),
 }));
 assert.equal(simulate('#e41a1c','Original'),'#e41a1c');
 assert.equal(simulate('#ff0000','Protanopia'),'#6d5f00');
 for(const vision of ['Protanopia','Deuteranopia','Tritanopia']){
   const c=rgb(simulate('#808080',vision));
   assert.ok(Math.abs(c.r-c.g)<=1&&Math.abs(c.g-c.b)<=1);
 }
});
