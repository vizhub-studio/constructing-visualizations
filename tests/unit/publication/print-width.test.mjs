import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('publication formatting uses 80 columns', () => {
  assert.equal(JSON.parse(readFileSync('.prettierrc','utf8')).printWidth,80);
  const source=readFileSync('src/examples/004-responding-to-resize/RespondingToResize.tsx','utf8');
  assert.ok(source.split('\n').every(line=>line.length<=80));
});
