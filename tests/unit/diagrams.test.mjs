import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('diagram registry matches the five standalone SVG assets', () => {
  const diagrams = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.equal(diagrams.length, 5);
  assert.equal(new Set(diagrams.map(d => d.id)).size, 5);
  assert.deepEqual(readdirSync('public/diagrams').sort(), diagrams.map(d => d.filename).sort());
  for (const d of diagrams) {
    const svg = readFileSync('public/diagrams/' + d.filename, 'utf8');
    assert.match(svg, /<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.match(svg, /viewBox="[^"]+"/);
    assert.match(svg, /<title>.+<\/title>/);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|(?:href|src)="https?:/i);
    assert.ok(d.title && d.description && d.chapter);
  }
});
