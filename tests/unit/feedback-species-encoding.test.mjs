import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scaleOrdinal } from 'd3-scale';
import * as shapes from 'd3-shape';
import ts from 'typescript';
import vm from 'node:vm';
test('species use stable redundant categorical channels', () => {
  const source=readFileSync(new URL('../../src/examples/050-species-scatter-plot/speciesEncoding.ts',import.meta.url),'utf8');
  const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
  const ctx={exports:{},require:n=>n==='d3-scale'?{scaleOrdinal}:shapes}; vm.runInNewContext(js,ctx);
  const {speciesColor,speciesPath}=ctx.exports;
  const names=['Adelie','Chinstrap','Gentoo'];
  assert.equal(new Set(names.map(speciesColor)).size,3);
  assert.equal(new Set(names.map(speciesPath)).size,3);
  assert.equal(speciesColor('unknown'),'#555555');
  assert.equal(speciesColor('Adelie'),speciesColor('Adelie'));
});
