// N7 gate: within-census comparability and composition for V78/V79.
// See docs/data-reviews/language-composition.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';

const csvUrl = new URL('../../public/datasets/un-population-by-language/un_population_by_language.csv', import.meta.url);
const rows = csvParse(await readFile(csvUrl, 'utf8'));
const census = rows.filter(row => row.country === 'Åland Islands' && row.year === '2020');

const areas = ['Total', 'Urban', 'Rural'];
const sexes = ['Both Sexes', 'Male', 'Female'];
const components = ['Swedish', 'Finnish', 'Other'];
const languages = [...components, 'Total'];

function cell(area, sex, language) {
  const matches = census.filter(row => row.area === area && row.sex === sex && row.language === language);
  assert.equal(matches.length, 1, `expected one observation for ${area} / ${sex} / ${language}`);
  const raw = matches[0].population;
  assert.ok(raw.trim() !== '', `missing population for ${area} / ${sex} / ${language}`);
  const value = Number(raw);
  assert.ok(Number.isFinite(value) && value >= 0, `invalid population ${raw}`);
  return value;
}

test('2020 census has a complete area × sex × language grid', () => {
  assert.equal(census.length, areas.length * sexes.length * languages.length);
  assert.deepEqual(new Set(census.map(row => row.area)), new Set(areas));
  assert.deepEqual(new Set(census.map(row => row.sex)), new Set(sexes));
  assert.deepEqual(new Set(census.map(row => row.language)), new Set(languages));
  for (const area of areas) for (const sex of sexes) for (const language of languages) cell(area, sex, language);
});

test('all cells share one methodology, reliability and publication year', () => {
  for (const field of ['recordType', 'reliability', 'sourceYear']) {
    assert.equal(new Set(census.map(row => row[field])).size, 1, `${field} varies within the census`);
  }
});

test('the reviewed V56 slice is unchanged', () => {
  assert.equal(cell('Total', 'Both Sexes', 'Swedish'), 25986);
  assert.equal(cell('Total', 'Both Sexes', 'Other'), 2738);
  assert.equal(cell('Total', 'Both Sexes', 'Finnish'), 1405);
  assert.equal(cell('Total', 'Both Sexes', 'Total'), 30129);
});

test('sex is additive: Male + Female = Both Sexes', () => {
  for (const area of areas) for (const language of languages) {
    assert.equal(cell(area, 'Male', language) + cell(area, 'Female', language), cell(area, 'Both Sexes', language),
      `${area} / ${language}`);
  }
});

test('residence is additive: Urban + Rural = Total area', () => {
  for (const sex of sexes) for (const language of languages) {
    assert.equal(cell('Urban', sex, language) + cell('Rural', sex, language), cell('Total', sex, language),
      `${sex} / ${language}`);
  }
});

test('language components close to the Total language row', () => {
  for (const area of areas) for (const sex of sexes) {
    const parts = components.reduce((sum, language) => sum + cell(area, sex, language), 0);
    assert.equal(parts, cell(area, sex, 'Total'), `${area} / ${sex}`);
  }
});

test('shares against the same-cell denominator sum to one', () => {
  for (const area of areas) for (const sex of sexes) {
    const denominator = cell(area, sex, 'Total');
    assert.ok(denominator > 0);
    const shares = components.map(language => cell(area, sex, language) / denominator);
    assert.ok(Math.abs(shares.reduce((a, b) => a + b, 0) - 1) < 1e-12);
  }
});

test('the 2000 census is not part of the comparison slice', () => {
  const earlier = rows.filter(row => row.country === 'Åland Islands' && row.year === '2000');
  assert.ok(earlier.every(row => row.area === 'Total'), '2000 has no residence breakdown');
  assert.ok(census.every(row => row.year === '2020'));
});
