import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import vm from 'node:vm';
const require = createRequire(import.meta.url);
for (const dir of ["006-loading-and-summarizing-data","007-scatterplot-basic","008-scatter-plot","011-tooltips","012-vanilla-tooltips"]) test(dir + ' status states and overlay', () => {
  const source = readFileSync(new URL('../../src/examples/' + dir + '/DataStatus.tsx', import.meta.url), 'utf8');
  const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  const context = {exports:{},require}; vm.runInNewContext(js,context);
  const render = (data,error) => renderToStaticMarkup(context.exports.DataStatus({data,error}));
  for (const [data,error,role,message] of [[null,null,'status','Loading penguins'],[[],null,'status','No penguin records'],[null,'Network failure','alert','Network failure']]) {
    const html = render(data,error); assert.ok(html.includes('role="'+role+'"')); assert.ok(html.includes(message));
    for(const cls of ['absolute','inset-0','z-10','pointer-events-none']) assert.ok(html.includes(cls));
  }
  assert.equal(render([{}],null),'');
});
