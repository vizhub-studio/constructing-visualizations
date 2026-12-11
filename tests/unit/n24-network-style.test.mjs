import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../../src/examples/035-force-directed-network/ForceDirectedNetwork.tsx', import.meta.url), 'utf8');
const renderer = readFileSync(new URL('../../src/examples/035-force-directed-network/renderNetwork.ts', import.meta.url), 'utf8');
const creditSource = readFileSync(new URL('../../src/examples/035-force-directed-network/NetworkCredit.tsx', import.meta.url), 'utf8');
test('network uses black nodes, tooltips and no labels or summary', () => {
  assert.match(renderer, /const nodeColor = '#000'/);
  assert.doesNotMatch(source + renderer, /SVGTextElement|className="summary|<text/);
  assert.match(renderer, /circles\s*\.selectAll\('title'\)\s*\.data\([\s\S]*?\.join\('title'\)/);
  assert.match(renderer, /lines\s*\.selectAll\('title'\)\s*\.data\([\s\S]*?\.join\('title'\)/);
  assert.match(source, /<NetworkCredit\s*\/>/);
  for (const credit of ['Evelina Gabasova', '10.5281/zenodo.1411479', 'CC BY 3.0']) assert.ok(creditSource.includes(credit));
});
