import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import vm from 'node:vm';
const require = createRequire(import.meta.url);
for (const dir of ["026-ranked-population-bar-chart","027-grouped-bar-chart","028-stacked-bar-chart","029-normalized-stacked-bar-chart","042-ranked-languages-by-census-population","043-language-population-grouped-bars"]) {
  test(dir + ' loading, empty and error states', () => {
    const source = readFileSync(new URL('../../../src/examples/' + dir + '/DataStatus.tsx', import.meta.url), 'utf8');
    const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    const context = { exports: {}, require };
    vm.runInNewContext(js, context);
    const render = (data, error) => renderToStaticMarkup(context.exports.DataStatus({ data, error, loadingMessage: 'Loading data', emptyMessage: 'No records' }));
    assert.match(render(null, ''), /role="status".*Loading data/);
    assert.match(render([], null), /role="status".*No records/);
    assert.match(render(null, 'Network failure'), /role="alert".*Network failure/);
    assert.equal(render([{}], ''), '');
  });
}
