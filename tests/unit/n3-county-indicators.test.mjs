// N3: 038 county indicators against docs/data-reviews/county-indicators.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import {
  fieldDomain, fields, incomeField, isUsable, joinCounties, matrixCells, pairPoints, parseAcsRow, parseCdcRow,
} from '../../src/examples/038-scatterplot-matrix/countyIndicators.ts';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const acs = csvParse(await read('public/datasets/acs-5yr-county/acs_5yr_county.csv'), parseAcsRow);
const cdc = csvParse(await read('public/datasets/cdc-places/cdc_places.csv'), parseCdcRow);
const join = joinCounties(acs, cdc);
const [poverty, obesity, diabetes] = fields;

test('source tables have unique five-character FIPS text with leading zeros intact', () => {
  assert.equal(acs.length, 3222);
  assert.equal(cdc.length, 3144);
  assert.equal(new Set(acs.map(row => row.GEOID)).size, 3222);
  assert.equal(new Set(cdc.map(row => row.county_fips)).size, 3144);
  assert.ok(acs.every(row => /^\d{5}$/.test(row.GEOID)));
  assert.ok(cdc.every(row => /^\d{5}$/.test(row.county_fips)));
  assert.equal(acs.filter(row => row.GEOID.startsWith('0')).length, 318);
  assert.equal(cdc.filter(row => row.county_fips.startsWith('0')).length, 318);
});

test('every source column is preserved as text', () => {
  assert.equal(Object.keys(acs[0].source).length, 16);
  assert.equal(Object.keys(cdc[0].source).length, 17);
  assert.equal(typeof acs[0].source.median_household_income, 'string');
});

test('join yields 3,144 unique counties; the 78 ACS-only IDs are Puerto Rico', () => {
  assert.equal(join.counties.length, 3144);
  assert.equal(new Set(join.counties.map(county => county.fips)).size, 3144);
  assert.equal(join.acsOnly.length, 78);
  assert.ok(join.acsOnly.every(fips => fips.startsWith('72')));
  assert.deepEqual(join.cdcOnly, []);
  assert.equal(join.invalidKeys, 0);
  assert.deepEqual(join.duplicateKeys, []);
  assert.ok(join.counties.some(county => county.fips === '01001'));
  assert.ok(join.counties.every(county => county.fips === county.acs.GEOID && county.fips === county.cdc.county_fips));
});

test('each pair of plotted indicators has 3,144 usable counties', () => {
  for (const [x, y] of [[poverty, obesity], [poverty, diabetes], [obesity, diabetes]]) {
    assert.equal(pairPoints(join.counties, x, y).length, 3144, `${x.key} × ${y.key}`);
  }
});

test('income would have 3,142 complete cases; Esmeralda NV and Kenedy TX lack it', () => {
  for (const field of fields) assert.equal(pairPoints(join.counties, incomeField, field).length, 3142);
  const missing = join.counties.filter(county => !isUsable(incomeField, county)).map(county => county.fips).sort();
  assert.deepEqual(missing, ['32009', '48261']);
  assert.ok(!fields.includes(incomeField), 'income is not plotted');
});

test('matrix is 3 × 3 with empty diagonals and symmetric panel counts', () => {
  const cells = matrixCells(join.counties);
  assert.equal(cells.length, 9);
  for (const cell of cells) {
    if (cell.i === cell.j) assert.equal(cell.points.length, 0);
    else {
      assert.equal(cell.points.length, 3144);
      const mirror = cells.find(other => other.i === cell.j && other.j === cell.i);
      assert.equal(mirror.points.length, cell.points.length);
    }
  }
});

test('fields carry labels, units and vintages; domains are valid percentages', () => {
  assert.deepEqual(fields.map(field => field.key), ['poverty', 'obesity', 'diabetes']);
  assert.match(poverty.source, /ACS 2019–2023/);
  assert.match(obesity.source, /PLACES 2024/);
  assert.match(diabetes.source, /PLACES 2024/);
  for (const field of fields) {
    assert.ok(field.label && field.unit.includes('%'));
    const [low, high] = fieldDomain(join.counties, field);
    assert.ok(low >= 0 && high <= 100 && low < high, field.key);
  }
});

const acsRow = (GEOID, pct_below_poverty = '10', median_household_income = '50000') =>
  parseAcsRow({ GEOID, name: 'A', state: 'S', pct_below_poverty, median_household_income });
const cdcRow = (county_fips, obesity_pct = '30', diabetes_pct = '10') =>
  parseCdcRow({ county_fips, location_name: 'A', state_abbr: 'S', obesity_pct, diabetes_pct });

test('synthetic: numeric-looking keys are rejected rather than coerced', () => {
  const result = joinCounties([acsRow('1001'), acsRow('01001')], [cdcRow('1001'), cdcRow('01001')]);
  assert.deepEqual(result.counties.map(county => county.fips), ['01001']);
  assert.equal(result.invalidKeys, 2);
});

test('synthetic: missing values drop a county only from panels that need them', () => {
  const result = joinCounties(
    [acsRow('00001'), acsRow('00002'), acsRow('00003', '')],
    [cdcRow('00001'), cdcRow('00002', ''), cdcRow('00003')],
  );
  assert.equal(pairPoints(result.counties, poverty, obesity).length, 1);
  assert.equal(pairPoints(result.counties, poverty, diabetes).length, 2);
  assert.equal(pairPoints(result.counties, obesity, diabetes).length, 2);
  assert.ok(Number.isNaN(result.counties[1].cdc.obesity_pct), 'blank is NaN, not zero');
});

test('synthetic: out-of-range percentages are unusable; duplicates and unmatched keys are reported', () => {
  const result = joinCounties([acsRow('00001', '120'), acsRow('00001'), acsRow('00002')], [cdcRow('00001'), cdcRow('00003')]);
  assert.equal(isUsable(poverty, result.counties[0]), false);
  assert.deepEqual(result.duplicateKeys, ['00001']);
  assert.deepEqual(result.acsOnly, ['00002']);
  assert.deepEqual(result.cdcOnly, ['00003']);
  assert.equal(fieldDomain(result.counties, poverty), null);
});

test('manifest lists the ACS and CDC files and no Penguins code remains', async () => {
  const manifest = JSON.parse(await read('src/examples/038-scatterplot-matrix/datasets.json'));
  assert.deepEqual(manifest, ['datasets/acs-5yr-county/acs_5yr_county.csv', 'datasets/cdc-places/cdc_places.csv']);
  const files = await readdir(new URL('../../src/examples/038-scatterplot-matrix/', import.meta.url));
  assert.ok(!files.includes('usePenguinsDataset.ts'));
  for (const file of files.filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(await read('src/examples/038-scatterplot-matrix/' + file), /penguin/i, file);
  }
});
