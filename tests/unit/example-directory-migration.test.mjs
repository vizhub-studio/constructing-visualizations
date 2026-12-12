import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
const read = path => JSON.parse(readFileSync(path, 'utf8'));
test('stable example IDs map to unique descriptive directories', () => {
  const registry = read('docs/example-registry.json');
  const mapping = read('docs/example-directory-migration.json').entries;
  const dirs = readdirSync('src/examples', { withFileTypes: true })
    .filter(e => e.isDirectory()).map(e => 'src/examples/' + e.name).sort();
  assert.deepEqual(dirs, registry.map(e => e.directory).sort());
  assert.equal(new Set(registry.map(e => e.directory)).size, registry.length);
  for (const e of registry)
    assert.match(e.directory, /^src\/examples\/[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
  for (const e of mapping) {
    const registered = registry.find(r => r.id === e.id);
    assert.equal(registered.directory, e.directory);
    assert.equal(e.oldDirectory.replace(/\/\d{3}-/, '/'), e.directory);
    assert.match(e.originalTree, /^[a-f0-9]{40}$/);
  }
});
