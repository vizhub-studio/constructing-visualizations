// N13 gate for V86: country concordance and census coverage of the UNSD
// language table. See docs/data-reviews/language-geography.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const rows = csvParse(await read('public/datasets/un-population-by-language/un_population_by_language.csv'));
const hierarchy = csvParse(await read('public/datasets/un-m49/un_m49_hierarchy.csv'));
const leaves = hierarchy.filter(row => row.iso_alpha3);
const leafByName = new Map(leaves.map(row => [row.name, row]));
const countries = [...new Set(rows.map(row => row.country))].sort();

const report = (title, value) => {
  const text = JSON.stringify(value);
  console.log(`::notice title=${title}::${text}`);
  console.log(`N13 ${title}: ${text}`);
};

test('the table covers 92 countries or areas', () => {
  assert.equal(countries.length, 92);
});

test('M49 leaf names and codes are unique, so exact matching is unambiguous', () => {
  assert.equal(leafByName.size, leaves.length);
  assert.equal(new Set(leaves.map(row => row.m49_code)).size, leaves.length);
  assert.ok(leaves.every(row => /^\d{3}$/.test(row.m49_code)), 'three-digit M49 codes with leading zeros');
});

test('exact name concordance to M49 leaves (no fuzzy matching)', () => {
  const matched = countries.filter(name => leafByName.has(name));
  const unmatched = countries.filter(name => !leafByName.has(name));
  report('concordance', { countries: countries.length, matched: matched.length, unmatched });
  assert.equal(matched.length + unmatched.length, 92);
});

test('census coverage per country', () => {
  const coverage = countries.map(country => {
    const own = rows.filter(row => row.country === country);
    const years = [...new Set(own.map(row => Number(row.year)))].sort((a, b) => a - b);
    const latest = years.at(-1);
    const latestRows = own.filter(row => Number(row.year) === latest && row.area === 'Total' && row.sex === 'Both Sexes');
    const total = latestRows.filter(row => row.language === 'Total');
    const categories = new Set(latestRows.filter(row => row.language !== 'Total').map(row => row.language)).size;
    const footnoted = latestRows.some(row => row.footnotes);
    return { country, years: years.length, latest, total: total.length, categories, footnoted };
  });
  const latestYears = coverage.map(item => item.latest);
  report('latest-years', { min: Math.min(...latestYears), max: Math.max(...latestYears),
    since2015: coverage.filter(item => item.latest >= 2015).length, before2005: coverage.filter(item => item.latest < 2005).length });
  report('no-single-total', coverage.filter(item => item.total !== 1).map(item => item.country));
  report('footnoted-latest', coverage.filter(item => item.footnoted).length);
  report('category-counts', { min: Math.min(...coverage.map(i => i.categories)), max: Math.max(...coverage.map(i => i.categories)) });
  assert.equal(coverage.length, 92);
});

test('candidate languages reported across countries', () => {
  const latestByCountry = new Map();
  for (const row of rows) latestByCountry.set(row.country, Math.max(latestByCountry.get(row.country) ?? 0, Number(row.year)));
  const counts = new Map();
  for (const row of rows) {
    if (Number(row.year) !== latestByCountry.get(row.country) || row.area !== 'Total' || row.sex !== 'Both Sexes' || row.language === 'Total') continue;
    counts.set(row.language, (counts.get(row.language) ?? 0) + 1);
  }
  const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 12);
  report('top-languages', top);
  assert.ok(top.length > 0);
});
