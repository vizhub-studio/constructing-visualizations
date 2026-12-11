// N2 / V56: ranked languages by census population (example 042).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import { languageLabel } from '../../src/examples/042-ranked-languages-by-census-population/census.ts';
import { parseLanguageCensusRow } from '../../src/examples/042-ranked-languages-by-census-population/parseLanguageCensusRow.ts';
import { rankedCensusSlice as census, selectRankedLanguages } from '../../src/examples/042-ranked-languages-by-census-population/selectRankedLanguages.ts';
import { validateRegistryCurriculum } from '../../scripts/course-curriculum.mjs';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const rows = csvParse(await read('public/datasets/un-population-by-language/un_population_by_language.csv'), parseLanguageCensusRow);
const ranked = selectRankedLanguages(rows);

test('loads the whole snapshot without inventing zeros', () => {
  assert.equal(rows.length, 43861);
  assert.equal(new Set(rows.map(row => row.country)).size, 92);
  assert.equal(rows.filter(row => Number.isNaN(row.population)).length, 0);
  assert.ok(rows.every(row => typeof row.footnotes === 'string' && typeof row.sourceMetadata === 'string'));
});

test('uses the reviewed slice', () => {
  assert.deepEqual(census, { country: 'Åland Islands', year: 2020, area: 'Total', sex: 'Both Sexes' });
});

test('ranks the three reviewed categories, largest first', () => {
  assert.deepEqual(ranked.languages.map(row => [row.language, row.population]),
    [['Swedish', 25986], ['Other', 2738], ['Finnish', 1405]]);
  assert.deepEqual(ranked.missing, []);
  assert.deepEqual(ranked.repeated, []);
});

test('keeps the census total out of the bars and reports it separately', () => {
  assert.ok(ranked.languages.every(row => row.language !== 'Total'));
  assert.equal(ranked.total.population, 30129);
  const parts = ranked.languages.reduce((sum, row) => sum + row.population, 0);
  assert.equal(parts, ranked.total.population);
});

test('carries provenance from the source rows', () => {
  const slice = [...ranked.languages, ranked.total];
  assert.equal(new Set(slice.map(row => row.recordType)).size, 1);
  assert.equal(new Set(slice.map(row => row.reliability)).size, 1);
  assert.ok(slice.every(row => row.sourceYear === 2024));
  assert.ok(slice.every(row => row.footnotes === ''));
  assert.ok(slice.every(row => row.rawValue.trim() !== ''));
});

test('labels the residual category explicitly', () => {
  assert.equal(languageLabel('Other'), 'Other (residual category)');
  assert.equal(languageLabel('Swedish'), 'Swedish');
});

const row = (language, population, overrides = {}) => parseLanguageCensusRow({
  country: 'Testland', year: '2010', area: 'Total', sex: 'Both Sexes', language, population,
  recordType: 'Census', reliability: 'Final', sourceYear: '2012', rawValue: population, footnotes: '', sourceMetadata: '{}',
  ...overrides,
});
const slice = { country: 'Testland', year: 2010, area: 'Total', sex: 'Both Sexes' };

test('synthetic: blank counts are missing, never zero bars', () => {
  const result = selectRankedLanguages([row('A', '10'), row('B', ''), row('Total', '10')], slice);
  assert.deepEqual(result.languages.map(r => r.language), ['A']);
  assert.deepEqual(result.missing, ['B']);
  assert.ok(Number.isNaN(row('B', ' ').population));
});

test('synthetic: other areas, sexes, years and countries are excluded', () => {
  const result = selectRankedLanguages([
    row('A', '5'),
    row('A', '50', { area: 'Urban' }),
    row('A', '60', { sex: 'Male' }),
    row('A', '70', { year: '2011' }),
    row('A', '80', { country: 'Elsewhere' }),
  ], slice);
  assert.deepEqual(result.languages.map(r => r.population), [5]);
  assert.equal(result.total, null);
});

test('synthetic: ties sort by name and repeated categories are reported', () => {
  const result = selectRankedLanguages([row('B', '3'), row('A', '3'), row('C', '1'), row('C', '2')], slice);
  assert.deepEqual(result.languages.map(r => r.language), ['A', 'B', 'C']);
  assert.equal(result.languages.find(r => r.language === 'C').population, 1);
  assert.deepEqual(result.repeated, ['C']);
});

test('registered as 042 for V56 in registry, curriculum, runtime index and manifest', async () => {
  const registry = JSON.parse(await read('docs/example-registry.json'));
  const curriculum = JSON.parse(await read('docs/course-curriculum.json'));
  validateRegistryCurriculum(curriculum, registry);
  const entry = registry.find(item => item.id === '042');
  assert.deepEqual(entry, {
    id: '042',
    title: 'Ranked Languages by Census Population',
    directory: 'src/examples/042-ranked-languages-by-census-population',
    component: 'RankedLanguagesByCensusPopulation',
    chapter: 8,
    teachingOrder: 20,
    vizhub: { id: null, url: null, status: 'not-published' },
    dagNodeId: 'V56',
    prerequisites: ['A026'],
  });
  assert.equal(curriculum.nodes.find(node => node.id === 'V56').exampleId, '042');
  const index = await read('src/examples/index.ts');
  assert.match(index, /import \{ RankedLanguagesByCensusPopulation \} from '\.\/042-ranked-languages-by-census-population\/RankedLanguagesByCensusPopulation';/);
  assert.match(index, /\{ id: '42', name: 'Ranked Languages by Census Population', component: RankedLanguagesByCensusPopulation \}/);
  const manifest = JSON.parse(await read('src/examples/042-ranked-languages-by-census-population/datasets.json'));
  assert.deepEqual(manifest, ['datasets/un-population-by-language/un_population_by_language.csv']);
});

test('the next free example ID is allocated sequentially', async () => {
  const registry = JSON.parse(await read('docs/example-registry.json'));
  const ids = registry.map(item => Number(item.id)).sort((a, b) => a - b);
  assert.deepEqual(ids, Array.from({ length: ids.length }, (_, i) => i + 1));
});
