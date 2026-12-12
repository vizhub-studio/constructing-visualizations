import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('diagram registry matches the standalone SVG assets', () => {
  const diagrams = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.ok(diagrams.some(d => d.id === 'animation-frame-throttling' && d.chapter === 12));
  assert.equal(new Set(diagrams.map(d => d.id)).size, diagrams.length);
  assert.deepEqual(readdirSync('public/diagrams').sort(), diagrams.map(d => d.filename).sort());
  for (const d of diagrams) {
    const svg = readFileSync('public/diagrams/' + d.filename, 'utf8');
    assert.match(svg, /<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.match(svg, /viewBox="[^"]+"/);
    assert.match(svg, /<title>.+<\/title>/);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|(?:href|src)="https?:/i);
    assert.equal(d.filename, d.id + '.svg');
    assert.ok(d.title && d.description && d.chapter);
  }
});
