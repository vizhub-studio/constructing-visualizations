import { readFile, readdir, access } from 'node:fs/promises';
import ts from 'typescript';
import { validateRegistryCurriculum } from './course-curriculum.mjs';

const registry = JSON.parse(await readFile('docs/example-registry.json', 'utf8'));
const curriculum = JSON.parse(await readFile('docs/course-curriculum.json', 'utf8'));
validateRegistryCurriculum(curriculum, registry);

const dirs = (await readdir('src/examples', { withFileTypes: true }))
  .filter(entry => entry.isDirectory()).map(entry => 'src/examples/' + entry.name);
const indexText = await readFile('src/examples/index.ts', 'utf8');
const index = ts.createSourceFile('index.ts', indexText, ts.ScriptTarget.Latest, true);
const declarations = index.statements.filter(ts.isVariableStatement).flatMap(statement => [...statement.declarationList.declarations]);
const exampleArray = declarations.find(declaration => declaration.name.getText(index) === 'examples')?.initializer;
if (!exampleArray || !ts.isArrayLiteralExpression(exampleArray)) throw new Error('Missing examples array');
const runtime = new Map();
const imports = new Map();
for (const statement of index.statements.filter(ts.isImportDeclaration)) {
  const bindings = statement.importClause?.namedBindings;
  if (!bindings || !ts.isNamedImports(bindings) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
  for (const binding of bindings.elements) imports.set(binding.name.text, statement.moduleSpecifier.text);
}
for (const entry of exampleArray.elements) {
  if (!ts.isObjectLiteralExpression(entry)) throw new Error('Invalid runtime registration');
  const value = name => entry.properties.find(prop => ts.isPropertyAssignment(prop) && prop.name.getText(index) === name)?.initializer;
  const id = value('id'), name = value('name'), component = value('component');
  if (!id || !ts.isStringLiteral(id) || !/^[1-9]\d*$/.test(id.text) ||
      !name || !ts.isStringLiteral(name) || !component || !ts.isIdentifier(component) || runtime.has(id.text)) {
    throw new Error('Invalid or duplicate runtime example registration');
  }
  runtime.set(id.text, { name: name.text, component: component.text });
}

const ids = new Set(), vizIds = new Set(), seenDirs = new Set();
for (const entry of registry) {
  if (!/^\d{3}$/.test(entry.id) || ids.has(entry.id) || seenDirs.has(entry.directory) ||
      !dirs.includes(entry.directory) || !/^src\/examples\/[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(entry.directory)) {
    throw new Error('Invalid registry identity ' + entry.id);
  }
  ids.add(entry.id);
  seenDirs.add(entry.directory);
  await access(entry.directory + '/' + entry.component + '.tsx');
  const registration = runtime.get(String(Number(entry.id)));
  if (!registration || registration.name !== entry.title || registration.component !== entry.component ||
      imports.get(entry.component) !== './' + entry.directory.split('/').pop() + '/' + entry.component) {
    throw new Error('Runtime registration mismatch ' + entry.id);
  }
  const data = JSON.parse(await readFile(entry.directory + '/datasets.json', 'utf8'));
  for (const item of data) {
    if (!item.startsWith('datasets/') || item.includes('..') || item.includes('\\')) throw new Error('Unsafe dataset path');
    await access('public/' + item);
  }
  if (entry.vizhub?.id) {
    if (vizIds.has(entry.vizhub.id) || entry.vizhub.url !== 'https://vizhub.com/viz/' + entry.vizhub.id) {
      throw new Error('Invalid VizHub mapping ' + entry.id);
    }
    vizIds.add(entry.vizhub.id);
  }
}
for (const dir of dirs) if (!seenDirs.has(dir)) throw new Error('Missing registry: ' + dir);
if (runtime.size !== registry.length) throw new Error('Unmapped runtime examples');
console.log('Registry validated:', registry.length, 'examples;', curriculum.nodes.length, 'curriculum nodes');
