import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { csvParse } from 'd3-dsv';
import ts from 'typescript';

const registry = JSON.parse(readFileSync('docs/example-registry.json', 'utf8'));
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

test('all numbered examples have local ResizeObserver lifecycle and scoped DOM access', () => {
  const problems = [];
  let inspected = 0;
  const staticStyles = [];
  for (const example of registry) {
    for (const path of files(example.directory)) {
      if (path.endsWith('.css')) {
        if (/!important\b/.test(readFileSync(path, 'utf8'))) problems.push(path + ': !important');
        continue;
      }
      if (!/\.tsx?$/.test(path)) continue;
      inspected++;
      const source = readFileSync(path, 'utf8');
      const ast = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
      function visit(node) {
        if (ts.isNewExpression(node) && node.expression.getText(ast) === 'ResizeObserver') {
          if (basename(path) !== 'useDimensions.ts' || !/\.disconnect\s*\(/.test(source))
            problems.push(path + ': ResizeObserver must be local and disconnected');
        }
        if (ts.isCallExpression(node) && /^document\.(querySelector(All)?|getElementById)$/.test(node.expression.getText(ast)))
          problems.push(path + ': document-wide DOM selection');
        if (ts.isJsxAttribute(node) && node.name.getText(ast) === 'style') {
          const expression = node.initializer && ts.isJsxExpression(node.initializer) && node.initializer.expression;
          if (expression && ts.isObjectLiteralExpression(expression) && expression.properties.every(p =>
            ts.isPropertyAssignment(p) && (ts.isStringLiteral(p.initializer) || ts.isNumericLiteral(p.initializer))))
            staticStyles.push(path);
        }
        ts.forEachChild(node, visit);
      }
      visit(ast);
    }
  }
  console.log('Example quality inventory: ' + registry.length + ' examples, ' + inspected + ' source files; static inline style candidates: ' + (staticStyles.join(', ') || 'none'));
  assert.deepEqual(problems, []);
});

for (const id of ['027', '028', '029']) {
  test(id + ' preserves source rows and columns while filtering in the model', async () => {
    const dir = registry.find(entry => entry.id === id).directory;
    const { parseReligionRow } = await import('../../' + dir + '/parseReligionRow.ts');
    const { filterRows } = await import('../../' + dir + '/filterRows.ts');
    const { religionPopulations } = await import('../../' + dir + '/model.ts');
    const input = csvParse(readFileSync('public/datasets/pew-religion/pew_religion.csv', 'utf8'));
    const parsed = input.map(parseReligionRow);
    assert.equal(parsed.length, input.length);
    assert.deepEqual(Object.keys(parsed[0]).sort(), [...input.columns].sort());
    assert.ok(Number.isNaN(parseReligionRow({ pct_2020: '' }).pct_2020));
    const expected = parsed.filter(row => row.iso3 && row.country && row.religion &&
      Number.isFinite(row.population_2020) && row.population_2020 > 0 &&
      Number.isFinite(row.pct_2020) && row.pct_2020 >= 0 && row.pct_2020 <= 100);
    assert.deepEqual(filterRows(parsed), expected);
    assert.deepEqual(religionPopulations(parsed), religionPopulations(expected));
    assert.equal(parsed.length, input.length);
  });
}
