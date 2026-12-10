// N11 / V910: dendrogram of the UN M49 hierarchy (example 044).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import {
  ancestry, buildHierarchy, contentHeight, layoutDendrogram, leafSpacing, parseRow,
} from '../../src/examples/044-dendrogram/dendrogram.ts';
import { validateRegistryCurriculum } from '../../scripts/course-curriculum.mjs';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const rows = csvParse(await read('public/datasets/un-m49/un_m49_hierarchy.csv'), parseRow);
const root = buildHierarchy(rows);

test('279 unique M49 codes with leading zeros and resolved parents', () => {
  assert.equal(rows.length, 279);
  assert.equal(new Set(rows.map(row => row.m49_code)).size, 279);
  assert.ok(rows.every(row => /^\d{3}$/.test(row.m49_code)));
  assert.equal(root.descendants().length, 279);
  assert.equal(root.data.name, 'World');
});

test('249 ISO3 leaves; every ISO3 row is a leaf and every leaf has ISO3', () => {
  const leaves = root.leaves();
  assert.equal(leaves.length, 249);
  assert.ok(leaves.every(leaf => /^[A-Z]{3}$/.test(leaf.data.iso_alpha3)));
  assert.equal(rows.filter(row => row.iso_alpha3).length, 249);
});

test('countries sit at different depths but the cluster aligns them', () => {
  const depths = new Set(root.leaves().map(leaf => leaf.depth));
  assert.ok(depths.size > 1, 'leaves at several depths');
  const laidOut = layoutDendrogram(root, 600, 3000);
  const leafPositions = new Set(laidOut.leaves().map(leaf => leaf.y));
  assert.equal(leafPositions.size, 1, 'every leaf shares one depth coordinate');
  assert.equal([...leafPositions][0], 600);
  for (const node of laidOut.descendants()) if (node.children) assert.ok(node.y < 600, node.data.name);
});

test('leaves are ordered contiguously by region and spread across the breadth', () => {
  const laidOut = layoutDendrogram(root, 600, 3000);
  const leaves = laidOut.leaves().sort((a, b) => a.x - b.x);
  const regions = leaves.map(leaf => leaf.ancestors().at(-2).data.m49_code);
  const seen = new Set();
  for (let i = 0; i < regions.length; i++) {
    if (i > 0 && regions[i] !== regions[i - 1]) assert.ok(!seen.has(regions[i]), 'region appears in one block');
    seen.add(regions[i]);
  }
  assert.ok(leaves[0].x >= 0 && leaves.at(-1).x <= 3000);
  assert.equal(new Set(leaves.map(leaf => leaf.x)).size, 249, 'no overlapping leaves');
});

test('content height leaves room for every country label', () => {
  assert.equal(contentHeight(249, 500), 249 * leafSpacing);
  assert.equal(contentHeight(10, 500), 500);
});

test('tooltips show ancestry and ISO3', () => {
  const india = root.leaves().find(leaf => leaf.data.iso_alpha3 === 'IND');
  assert.equal(ancestry(india), 'World / Asia / Southern Asia / India (IND)');
});

test('invalid rows are rejected', () => {
  assert.throws(() => parseRow({ name: '', level: '4', m49_code: '999', parent_m49: '001' }));
  assert.throws(() => parseRow({ name: 'X', level: '4', m49_code: '999', parent_m49: '' }));
  assert.throws(() => buildHierarchy([...rows, { ...rows[1], m49_code: '998', parent_m49: '997' }]));
});

test('registered as 044 for V910 in registry, curriculum, runtime index and manifest', async () => {
  const registry = JSON.parse(await read('docs/example-registry.json'));
  const curriculum = JSON.parse(await read('docs/course-curriculum.json'));
  validateRegistryCurriculum(curriculum, registry);
  assert.deepEqual(registry.find(item => item.id === '044'), {
    id: '044',
    title: 'Dendrogram',
    directory: 'src/examples/044-dendrogram',
    component: 'Dendrogram',
    chapter: 11,
    teachingOrder: 100,
    vizhub: { id: null, url: null, status: 'not-published' },
    dagNodeId: 'V910',
    prerequisites: ['A036'],
  });
  assert.equal(curriculum.nodes.find(node => node.id === 'V910').exampleId, '044');
  const index = await read('src/examples/index.ts');
  assert.match(index, /import \{ Dendrogram \} from '\.\/044-dendrogram\/Dendrogram';/);
  assert.match(index, /\{ id: '44', name: 'Dendrogram', component: Dendrogram \}/);
  assert.deepEqual(JSON.parse(await read('src/examples/044-dendrogram/datasets.json')), ['datasets/un-m49/un_m49_hierarchy.csv']);
});
