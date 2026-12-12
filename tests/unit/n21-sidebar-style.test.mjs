import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('selection styles contain no layout-affecting utilities', () => {
  const source = readFileSync(new URL('../../src/App.tsx', import.meta.url), 'utf8');
  assert.match(source, /selectedId === example.id \? 'bg-gray-100 text-black' : 'hover:bg-gray-50'/);
  assert.match(source, /showDiagrams \? 'bg-gray-100 text-black' : 'hover:bg-gray-50'/);
  assert.match(source, /focus-visible:ring-inset/);
});
