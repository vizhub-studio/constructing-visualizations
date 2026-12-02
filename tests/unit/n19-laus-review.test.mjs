import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
const read = p => readFileSync(new URL('../../public/datasets/' + p, import.meta.url), 'utf8');
test('reviewed annual LAUS series and New York coverage', () => {
  const rows = csvParse(read('bls-laus/bls_laus_county.csv'));
  const geo = new Set(JSON.parse(read('us-county-geometry/geojson-counties-fips.json')).features.map(f => String(f.id)));
  assert.equal(rows.length, 119103);
  assert.equal(new Set(rows.map(r => r.geoid + '|' + r.year)).size, rows.length);
  assert.equal(new Set(rows.map(r => r.geoid)).size, 3225);
  assert.ok(rows.every(r => /^\d{5}$/.test(r.geoid) && +r.year >= 1990 && +r.year <= 2026 && r.unemployment_rate.trim() && Number.isFinite(+r.unemployment_rate) && +r.unemployment_rate >= 0 && +r.unemployment_rate <= 100));
  assert.deepEqual([...new Set(rows.filter(r => !geo.has(r.geoid)).map(r => r.geoid))].sort(), ['02063','02066','02158','02201','02232','02280','09110','09120','09130','09140','09150','09160','09170','09180','09190','46102']);
  const ny = rows.filter(r => r.state_abbr === 'NY' && r.geoid.startsWith('36') && +r.year >= 2000 && +r.year <= 2025);
  assert.equal(ny.length, 1612);
  const byCounty = new Map();
  for (const row of ny) {
    if (!byCounty.has(row.geoid)) byCounty.set(row.geoid, new Set());
    byCounty.get(row.geoid).add(+row.year);
  }
  assert.equal(byCounty.size, 62);
  for (const [id, years] of byCounty) { assert.ok(geo.has(id)); assert.equal(years.size, 26); }
  for (const [year, rate] of [[2000,3.3],[2020,6.9],[2025,3.4]]) assert.equal(+ny.find(r => r.geoid === '36001' && +r.year === year).unemployment_rate, rate);
});
