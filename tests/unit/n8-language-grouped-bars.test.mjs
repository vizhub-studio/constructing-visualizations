// N8 / V78: language population grouped bars (example 043).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import { parseLanguageCensusRow } from '../../src/examples/043-language-population-grouped-bars/parseLanguageCensusRow.ts';
import { bothSexes, census, languageLabel, totalArea, totalLanguage } from '../../src/examples/043-language-population-grouped-bars/census.ts';
import { groupedBars, measureValue } from '../../src/examples/043-language-population-grouped-bars/groupedBars.ts';
import { groupings } from '../../src/examples/043-language-population-grouped-bars/groupings.ts';
import { validateRegistryCurriculum } from '../../scripts/course-curriculum.mjs';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const rows = csvParse(await read('public/datasets/un-population-by-language/un_population_by_language.csv'), parseLanguageCensusRow);
const [bySex, byResidence] = groupings;
const value = (area, sex, language) => {
  const matches = rows.filter(row => row.country === census.country && row.year === census.year &&
    row.area === area && row.sex === sex && row.language === language);
  assert.equal(matches.length, 1, `${area} / ${sex} / ${language}`);
  return matches[0].population;
};
const cell = (model, language, group) => model.cells.find(c => c.language === language && c.group === group);

test('uses the gated census and the two component groupings', () => {
  assert.deepEqual(census, { country: 'Åland Islands', year: 2020 });
  assert.deepEqual(groupings.map(g => [g.key, g.groups]), [['sex', ['Male', 'Female']], ['residence', ['Urban', 'Rural']]]);
});

for (const grouping of groupings) {
  test(`${grouping.key}: six bars, ranked languages, no totals`, () => {
    const model = groupedBars(rows, grouping);
    assert.deepEqual(model.languages, ['Swedish', 'Other', 'Finnish']);
    assert.equal(model.cells.length, 6);
    assert.deepEqual(model.missing, []);
    assert.deepEqual(model.repeated, []);
    for (const c of model.cells) {
      assert.notEqual(c.language, totalLanguage);
      assert.notEqual(c.row.language, totalLanguage);
      if (grouping.key === 'sex') {
        assert.equal(c.row.area, totalArea);
        assert.notEqual(c.row.sex, bothSexes);
      } else {
        assert.equal(c.row.sex, bothSexes);
        assert.notEqual(c.row.area, totalArea);
      }
    }
  });

  test(`${grouping.key}: shares use the same-group census total and sum to one`, () => {
    const model = groupedBars(rows, grouping);
    for (const group of grouping.groups) {
      const groupCells = model.cells.filter(c => c.group === group);
      const total = value(grouping.area(group), grouping.sex(group), totalLanguage);
      assert.ok(groupCells.every(c => c.denominator === total));
      const sum = groupCells.reduce((s, c) => s + measureValue(c, 'share'), 0);
      assert.ok(Math.abs(sum - 1) < 1e-12, `${group}: ${sum}`);
    }
  });
}

test('components add up to the Total/Both Sexes counts V56 shows', () => {
  const sex = groupedBars(rows, bySex);
  const residence = groupedBars(rows, byResidence);
  for (const language of sex.languages) {
    const overall = value(totalArea, bothSexes, language);
    assert.equal(cell(sex, language, 'Male').count + cell(sex, language, 'Female').count, overall, language);
    assert.equal(cell(residence, language, 'Urban').count + cell(residence, language, 'Rural').count, overall, language);
  }
  assert.equal(value(totalArea, bothSexes, 'Swedish'), 25986);
});

test('counts are the measure by default and match source rows', () => {
  const model = groupedBars(rows, bySex);
  for (const c of model.cells) assert.equal(measureValue(c, 'count'), value(c.row.area, c.row.sex, c.language));
});

test('provenance comes from the rows', () => {
  const model = groupedBars(rows, byResidence);
  assert.equal(new Set(model.cells.map(c => c.row.recordType)).size, 1);
  assert.equal(model.provenance.sourceYear, 2024);
  assert.equal(languageLabel('Other'), 'Other (residual category)');
});

const row = (area, sex, language, population) => parseLanguageCensusRow({
  country: 'Testland', year: '2010', area, sex, language, population,
  recordType: 'Census', reliability: 'Final', sourceYear: '2012', rawValue: population, footnotes: '', sourceMetadata: '{}',
});
const testland = { country: 'Testland', year: 2010 };

test('synthetic: missing counts are listed, missing denominators give no share', () => {
  const synthetic = [
    row('Total', 'Both Sexes', 'A', '10'), row('Total', 'Both Sexes', 'B', '5'), row('Total', 'Both Sexes', 'Total', '15'),
    row('Total', 'Male', 'A', '6'), row('Total', 'Male', 'B', ''), row('Total', 'Male', 'Total', '9'),
    row('Total', 'Female', 'A', '4'), row('Total', 'Female', 'B', '2'),
  ];
  const model = groupedBars(synthetic, bySex, testland);
  assert.deepEqual(model.languages, ['A', 'B']);
  assert.deepEqual(model.missing, ['Male / B']);
  assert.equal(cell(model, 'A', 'Male').share, 6 / 9);
  assert.ok(Number.isNaN(cell(model, 'A', 'Female').share), 'no Female total, no share');
  assert.equal(cell(model, 'A', 'Female').count, 4);
});

test('synthetic: repeated observations are reported', () => {
  const synthetic = [
    row('Total', 'Both Sexes', 'A', '10'), row('Urban', 'Both Sexes', 'A', '4'), row('Urban', 'Both Sexes', 'A', '5'),
    row('Rural', 'Both Sexes', 'A', '6'), row('Urban', 'Both Sexes', 'Total', '4'), row('Rural', 'Both Sexes', 'Total', '6'),
  ];
  assert.deepEqual(groupedBars(synthetic, byResidence, testland).repeated, ['Urban / A']);
});

test('registered as 043 for V78 in registry, curriculum, runtime index and manifest', async () => {
  const registry = JSON.parse(await read('docs/example-registry.json'));
  const curriculum = JSON.parse(await read('docs/course-curriculum.json'));
  validateRegistryCurriculum(curriculum, registry);
  assert.deepEqual(registry.find(item => item.id === '043'), {
    id: '043',
    title: 'Language Population Grouped Bars',
    directory: 'src/examples/043-language-population-grouped-bars',
    component: 'LanguagePopulationGroupedBars',
    chapter: 8,
    teachingOrder: 100,
    vizhub: { id: null, url: null, status: 'not-published' },
    dagNodeId: 'V78',
    prerequisites: ['V56', 'A027'],
  });
  assert.equal(curriculum.nodes.find(node => node.id === 'V78').exampleId, '043');
  const index = await read('src/examples/index.ts');
  assert.match(index, /import \{ LanguagePopulationGroupedBars \} from '\.\/043-language-population-grouped-bars\/LanguagePopulationGroupedBars';/);
  assert.match(index, /\{ id: '43', name: 'Language Population Grouped Bars', component: LanguagePopulationGroupedBars \}/);
  const manifest = JSON.parse(await read('src/examples/043-language-population-grouped-bars/datasets.json'));
  assert.deepEqual(manifest, ['datasets/un-population-by-language/un_population_by_language.csv']);
});

test('census constants, parser and loader remain reusable whole-file listings', async () => {
  const ranked = 'src/examples/042-ranked-languages-by-census-population/';
  const grouped = 'src/examples/043-language-population-grouped-bars/';
  for (const file of ['census.ts', 'parseLanguageCensusRow.ts', 'useLanguageCensusDataset.ts']) {
    assert.equal(await read(ranked + file), await read(grouped + file), file);
  }
});
