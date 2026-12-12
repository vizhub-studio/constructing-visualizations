import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('diagram registry matches the standalone SVG assets', () => {
  const diagrams = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.equal(diagrams.length, 40);
  assert.deepEqual([...new Set(diagrams.map(d => d.chapter))],
    Array.from({ length: 12 }, (_, i) => i + 1));
  assert.ok(diagrams.some(d => d.id === 'animation-frame-throttling' && d.chapter === 12));
  assert.equal(new Set(diagrams.map(d => d.id)).size, diagrams.length);
  assert.deepEqual(readdirSync('public/diagrams').sort(), diagrams.map(d => d.filename).sort());
  for (const d of diagrams) {
    const svg = readFileSync('public/diagrams/' + d.filename, 'utf8');
    assert.match(svg, /<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.match(svg, /viewBox="[^"]+"/);
    assert.ok(svg.includes('>' + d.title + '</title>'));
    assert.ok(svg.includes('>' + d.description + '</desc>'));
    assert.match(d.id, /^[a-z][a-z0-9-]*$/);
    assert.doesNotMatch(svg, /<!|<image|<style|\bon\w+\s*=|href\s*=|src\s*=|url\s*\(|@import/i);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|(?:href|src)="https?:/i);
    assert.equal(d.filename, d.id + '.svg');
    assert.ok(d.title && d.description && d.chapter);
  }
});
