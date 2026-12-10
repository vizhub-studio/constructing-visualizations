// N1: animated crossfiltering in 023. Pure bin, filter and timing logic.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import { scaleLinear } from 'd3-scale';
import { histogramBins, selectedBins, targetBinCount } from '../../src/examples/023-crossfiltered-histograms/bins.ts';
import {
  binKey, enterDelay, enterDuration, enterStagger, motionTiming, settleTime, standardMotion, transitionName, updateDuration,
} from '../../src/examples/023-crossfiltered-histograms/transitions.ts';
import { attributes, matches } from '../../src/examples/023-crossfiltered-histograms/config.ts';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const numeric = text => (text?.trim() ? Number(text) : NaN);
// Same parsing as the example's usePenguinsDataset hook.
const data = csvParse(await read('public/datasets/palmer-penguins/penguins.csv'), row => ({
  ...row,
  bill_length_mm: numeric(row.bill_length_mm),
  bill_depth_mm: numeric(row.bill_depth_mm),
  flipper_length_mm: numeric(row.flipper_length_mm),
  body_mass_g: numeric(row.body_mass_g),
}));
const [bodyMass, billLength] = attributes;
const keys = bins => bins.map(binKey);
const lengths = bins => bins.map(bin => bin.length);

test('timing matches the reference histogram.js', () => {
  assert.equal(enterDuration, 750);
  assert.equal(enterStagger, 40);
  assert.equal(updateDuration, 70);
  assert.equal(typeof transitionName, 'string');
  assert.deepEqual(standardMotion, { enterDuration: 750, enterStagger: 40, updateDuration: 70 });
  assert.equal(enterDelay(0, standardMotion), 0);
  assert.equal(enterDelay(19, standardMotion), 760);
  assert.equal(settleTime(20, standardMotion), 750 + 19 * 40);
});

test('reduced motion renders immediately', () => {
  assert.equal(motionTiming(true), null);
  assert.equal(motionTiming(false), standardMotion);
  assert.equal(settleTime(20, null), 0);
});

test('bin keys come from boundaries', () => {
  assert.equal(binKey({ x0: 3000, x1: 3200 }), '3000:3200');
  assert.notEqual(binKey({ x0: 3000, x1: 3200 }), binKey({ x0: 3200, x1: 3400 }));
});

for (const attribute of attributes) {
  test(`${attribute.label}: full-data bins are contiguous, unique and complete`, () => {
    const result = histogramBins(data, attribute.value);
    assert.ok(result);
    const { domain, baseline } = result;
    assert.ok(baseline.length > 1);
    assert.equal(new Set(keys(baseline)).size, baseline.length);
    assert.equal(baseline[0].x0, domain[0]);
    assert.equal(baseline.at(-1).x1, domain[1]);
    for (let i = 1; i < baseline.length; i++) assert.equal(baseline[i].x0, baseline[i - 1].x1);
    const valid = data.filter(row => Number.isFinite(attribute.value(row))).length;
    assert.equal(lengths(baseline).reduce((a, b) => a + b, 0), valid);
    const ticks = scaleLinear().domain(domain).ticks(targetBinCount);
    assert.ok(baseline.slice(1).every(bin => ticks.includes(bin.x0)), 'interior boundaries are ticks');
  });
}

test('bins depend only on data, so resizing cannot change keys', () => {
  assert.equal(histogramBins.length, 2, 'no width or height input');
  const first = histogramBins(data, bodyMass.value);
  const second = histogramBins(data, bodyMass.value);
  assert.deepEqual(keys(first.baseline), keys(second.baseline));
});

test('with no filters the highlighted bins equal the background bins', () => {
  const filteredData = data.filter(row => matches(row, {}));
  assert.equal(filteredData.length, data.length);
  for (const attribute of attributes) {
    const { generator, baseline } = histogramBins(data, attribute.value);
    const selected = selectedBins(generator, filteredData, attribute.value);
    assert.deepEqual(keys(selected), keys(baseline));
    assert.deepEqual(lengths(selected), lengths(baseline));
  }
});

test('a brush keeps every key (no enter or exit) and lowers or keeps each count', () => {
  const filters = { body_mass_g: [3500, 4500] };
  const filteredData = data.filter(row => matches(row, filters));
  assert.ok(filteredData.length > 0 && filteredData.length < data.length);
  for (const attribute of attributes) {
    const { generator, baseline } = histogramBins(data, attribute.value);
    const selected = selectedBins(generator, filteredData, attribute.value);
    assert.deepEqual(keys(selected), keys(baseline), attribute.key);
    selected.forEach((bin, i) => assert.ok(bin.length <= baseline[i].length));
    const finite = filteredData.filter(row => Number.isFinite(attribute.value(row))).length;
    assert.equal(lengths(selected).reduce((a, b) => a + b, 0), finite);
  }
});

test('an empty selection keeps all bins at zero instead of removing them', () => {
  const filteredData = data.filter(row => matches(row, { body_mass_g: [0, 1] }));
  assert.equal(filteredData.length, 0);
  for (const attribute of attributes) {
    const { generator, baseline } = histogramBins(data, attribute.value);
    const selected = selectedBins(generator, filteredData, attribute.value);
    assert.deepEqual(keys(selected), keys(baseline));
    assert.ok(selected.every(bin => bin.length === 0));
  }
});

test('filters intersect, include their bounds and drop missing values only on active axes', () => {
  const filters = { body_mass_g: [3500, 4500], bill_length_mm: [40, 45] };
  const both = data.filter(row => matches(row, filters));
  const expected = data.filter(row => {
    const mass = bodyMass.value(row), bill = billLength.value(row);
    return mass >= 3500 && mass <= 4500 && bill >= 40 && bill <= 45;
  });
  assert.equal(both.length, expected.length);
  const exact = data.find(row => Number.isFinite(bodyMass.value(row)));
  const mass = bodyMass.value(exact);
  assert.ok(matches(exact, { body_mass_g: [mass, mass] }));
  const missing = { ...exact, bill_length_mm: NaN };
  assert.ok(matches(missing, { body_mass_g: [mass, mass] }), 'inactive axis ignores NaN');
  assert.ok(!matches(missing, { bill_length_mm: [0, 1000] }), 'active axis rejects NaN');
});

test('renderMarks follows the reference pattern without d3-rosetta', async () => {
  const base = 'src/examples/023-crossfiltered-histograms/';
  // The join, the enter/update motion and the exit/snap motion live in three files.
  const source = (await Promise.all(['renderMarks.ts', 'enterAndUpdate.ts', 'exitAndSnap.ts'].map(file => read(base + file)))).join('\n');
  assert.match(source, /\.data\(bins, binKey\)/);
  assert.match(source, /easeLinear/);
  assert.match(source, /\.interrupt\(transitionName\)/);
  assert.match(source, /enterDelay\(i, motion\)/);
  assert.doesNotMatch(source, /d3-rosetta/);
  const layers = await read(base + 'useBinLayers.ts');
  assert.match(layers, /usePrefersReducedMotion\(\)/);
});
