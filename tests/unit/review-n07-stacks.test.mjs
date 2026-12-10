import test from 'node:test';
import assert from 'node:assert/strict';
import { rankCountries } from '../../src/examples/026-ranked-population-bar-chart/rankCountries.ts';
import { religionPopulations as counts } from '../../src/examples/028-stacked-bar-chart/model.ts';
import { religionPopulations as shares } from '../../src/examples/029-normalized-stacked-bar-chart/model.ts';

test('ranking uses country membership, year, positive population and stable ISO tie', () => {
  const row = (iso_code, total_population, year = 2024) => ({iso_code, total_population, year});
  const result = rankCountries({population: [row('BBB', 100), row('AAA', 100), row('CCC', 0), row('DDD', 999, 2023), row('AGG', 9999)], hierarchy: ['AAA','BBB','CCC','DDD'].map(iso_alpha3 => ({iso_alpha3, level: '4'}))});
  assert.deepEqual(result.map(r => r.iso_code), ['AAA', 'BBB']);
});
test('stack counts and normalization preserve category order and zero totals', () => {
  const rows = [
    {country:'Test',iso3:'AAA', religion:'B', population_2020:100, pct_2020:25},
    {country:'Test',iso3:'AAA', religion:'A', population_2020:100, pct_2020:75},
    {country:'Test',iso3:'BBB', religion:'A', population_2020:50, pct_2020:0},
  ];
  assert.deepEqual(counts(rows).religionKeys, ['A','B']);
  assert.equal(Math.max(...counts(rows).bars.filter(b => b.group === 'AAA').map(b => b.high)), 100);
  assert.equal(Math.max(...shares(rows).bars.filter(b => b.group === 'AAA').map(b => b.high)), 1);
  assert.ok(shares(rows).bars.filter(b => b.group === 'BBB').every(b => b.low === 0 && b.high === 0));
});
