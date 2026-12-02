import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
const [id, exported] = process.argv.slice(2);
if (!id || !exported) throw new Error('Usage: node scripts/compare-vizhub-example.mjs ID extracted-export-directory');
const registry = JSON.parse(await readFile('docs/example-registry.json', 'utf8'));
const entry = registry.find(e => e.id === id.padStart(3, '0'));
if (!entry) throw new Error('Unknown example');
const { readdir } = await import('node:fs/promises');
const hash = b => createHash('sha256').update(b).digest('hex');
const names = await readdir(entry.directory);
let different = 0;
for (const name of names.filter(n => /\.tsx?$/.test(n))) {
  const original = await readFile(path.join(entry.directory, name));
  const candidates = ['source/' + name, name, name.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js')];
  let match = false;
  for (const candidate of candidates) {
    try { if (hash(original) === hash(await readFile(path.join(exported, candidate)))) { match = true; break; } } catch { /* try alternative */ }
  }
  if (!match) { console.error('Review source difference:', name); different++; }
}
const datasets = JSON.parse(await readFile(path.join(entry.directory, 'datasets.json'), 'utf8'));
for (const name of datasets) {
  try { if (hash(await readFile(path.join('public', name))) !== hash(await readFile(path.join(exported, name)))) throw new Error('Different bytes'); }
  catch { console.error('Review dataset difference:', name); different++; }
}
if (different) process.exitCode = 1;
else console.log('Exact educational source and dataset bytes match; wrapper/runtime still require verification.');
