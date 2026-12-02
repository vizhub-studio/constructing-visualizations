import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
const read = p => readFileSync(new URL('../../public/datasets/' + p, import.meta.url), 'utf8');
test('world features join by numeric M49 or are explicitly listed', () => {
  const leaves = new Set(csvParse(read('un-m49/un_m49_hierarchy.csv')).filter(r => r.iso_alpha3).map(r => r.m49_code));
  const { features } = JSON.parse(read('world-country-geometry/countries-110m.geojson'));
  assert.equal(features.length, 177);
  assert.equal(new Set(features.map(f => f.id)).size, features.length);
  assert.ok(features.every(f => f.geometry && ['Polygon','MultiPolygon'].includes(f.geometry.type)));
  const exceptions = features.filter(f => !leaves.has(f.properties.m49)).map(f => ({ id: f.id, name: f.properties.name, m49: f.properties.m49 }));
  assert.equal(features.find(f => f.properties.name === 'Norway').properties.m49, '578');
  assert.equal(features.find(f => f.properties.name === 'France').properties.m49, '250');
  assert.equal(exceptions.length, 3);
  assert.deepEqual(exceptions, JSON.parse(read('world-country-geometry/unmatched.json')));
  const matched = features.filter(f => leaves.has(f.properties.m49));
  assert.equal(new Set(matched.map(f => f.properties.m49)).size, matched.length);
});
