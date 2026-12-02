// N4: 039 OpenRouter parallel coordinates against docs/data-reviews/parallel-coordinates.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import {
  axes, axisScale, isEligible, matchesFilters, parseModelRow, perMillion, prepareModels,
} from '../../src/examples/039-parallel-coordinates-with-brushing/openRouterModels.ts';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const rows = csvParse(await read('public/datasets/openrouter-models/openrouter_models.csv'), parseModelRow);
const set = prepareModels(rows);
const [context, input, output] = axes;
// Relative tolerance: values span 0 to 10,000,000.
const close = (actual, expected, message) =>
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), `${message}: ${actual} ≠ ${expected}`);

test('snapshot: 339 unique models complete on all three axes, one date', () => {
  assert.equal(rows.length, 339);
  assert.equal(new Set(rows.map(row => row.model_id)).size, 339);
  for (const axis of axes) assert.ok(rows.every(row => Number.isFinite(axis.value(row))), axis.key);
  assert.deepEqual(set.snapshotDates, ['2026-06-26']);
});

test('335 eligible models; exactly the four negative-price records are excluded', () => {
  assert.equal(set.eligible.length, 335);
  assert.deepEqual(set.excluded.map(row => row.model_id).sort(),
    ['openrouter/auto', 'openrouter/bodybuilder', 'openrouter/fusion', 'openrouter/pareto-code']);
  assert.ok(set.excluded.every(row => row.prompt_price_per_token < 0 || row.completion_price_per_token < 0));
});

test('the 26 free models are retained at zero', () => {
  assert.equal(set.free.length, 26);
  assert.ok(set.free.every(row => set.eligible.includes(row)));
  assert.ok(set.free.every(row => input.value(row) === 0 && output.value(row) === 0));
  assert.equal(set.eligible.filter(row => input.value(row) > 0 && output.value(row) > 0).length, 309);
});

test('per-million conversion is exact for the reviewed extremes', () => {
  assert.equal(perMillion(0.00015), 150);
  assert.equal(perMillion(0.0006), 600);
  assert.equal(perMillion(0.000005), 5);
  assert.equal(perMillion(0.0000005), 0.5);
  assert.equal(perMillion(0), 0);
  assert.equal(Math.max(...set.eligible.map(input.value)), 150);
  assert.equal(Math.max(...set.eligible.map(output.value)), 600);
});

test('prices share one zero-based domain; context spans 4,095 to 10M tokens', () => {
  assert.deepEqual(set.priceDomain, [0, 600]);
  assert.deepEqual(set.contextDomain, [4095, 10000000]);
  const inputScale = axisScale(input, set, [400, 40]);
  const outputScale = axisScale(output, set, [400, 40]);
  assert.deepEqual(inputScale.domain(), outputScale.domain());
  assert.equal(inputScale(0), 400, 'zero price sits on the baseline');
  assert.equal(outputScale(600), 40);
});

test('medians quantify the low-price compression shown in the note', () => {
  close(set.medians.input, 0.375, 'median input');
  close(set.medians.output, 1.25, 'median output');
});

test('context uses a log scale that round-trips brush pixels to tokens', () => {
  const y = axisScale(context, set, [400, 40]);
  assert.equal(typeof y.base, 'function', 'log scale');
  const [low, high] = y.domain();
  assert.ok(low <= 4095 && high >= 10000000);
  for (const tokens of [4095, 32768, 131072, 1000000, 10000000]) close(y.invert(y(tokens)), tokens, 'invert');
  const linear = axisScale(input, set, [400, 40]);
  for (const price of [0, 0.375, 15, 600]) close(linear.invert(linear(price)), price, 'invert');
});

test('filters: empty passes all, bounds are inclusive, axes intersect', () => {
  assert.equal(set.eligible.filter(row => matchesFilters(row, {})).length, 335);
  const free = set.eligible.filter(row => matchesFilters(row, { input: [0, 0], output: [0, 0] }));
  assert.equal(free.length, 26);
  const longContext = set.eligible.filter(row => matchesFilters(row, { context: [1000000, 10000000] }));
  assert.ok(longContext.length > 0 && longContext.every(row => row.context_length >= 1000000));
  const both = set.eligible.filter(row => matchesFilters(row, { context: [1000000, 10000000], input: [0, 0] }));
  assert.ok(both.every(row => longContext.includes(row) && free.includes(row)));
  const cheapInput = set.eligible.filter(row => matchesFilters(row, { input: [0, 0.375] }));
  assert.ok(cheapInput.length >= 335 / 2, 'median is inclusive');
});

const model = overrides => parseModelRow({
  model_id: 'x', name: 'X', provider: 'P', context_length: '8192', prompt_price_per_token: '0.000001',
  completion_price_per_token: '0.000002', modality: 'text->text', snapshot_date: '2026-06-26', description: '',
  created_timestamp: '0', ...overrides,
});

test('synthetic: zero is kept; negative, blank and non-positive context are excluded', () => {
  assert.equal(isEligible(model({})), true);
  assert.equal(isEligible(model({ prompt_price_per_token: '0', completion_price_per_token: '0' })), true);
  assert.equal(isEligible(model({ prompt_price_per_token: '-1' })), false);
  assert.equal(isEligible(model({ completion_price_per_token: '' })), false, 'blank is missing, not free');
  assert.ok(Number.isNaN(model({ completion_price_per_token: '' }).completion_price_per_token));
  assert.equal(isEligible(model({ context_length: '0' })), false);
  assert.equal(isEligible(model({ context_length: '' })), false);
});

test('synthetic: an all-free set still gets a usable price domain', () => {
  const result = prepareModels([model({ prompt_price_per_token: '0', completion_price_per_token: '0' })]);
  assert.deepEqual(result.priceDomain, [0, 1]);
  assert.equal(result.free.length, 1);
});

test('manifest lists the snapshot and no Penguins code remains', async () => {
  const manifest = JSON.parse(await read('src/examples/039-parallel-coordinates-with-brushing/datasets.json'));
  assert.deepEqual(manifest, ['datasets/openrouter-models/openrouter_models.csv']);
  const files = await readdir(new URL('../../src/examples/039-parallel-coordinates-with-brushing/', import.meta.url));
  assert.ok(!files.includes('usePenguinsDataset.ts'));
  for (const file of files.filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(await read('src/examples/039-parallel-coordinates-with-brushing/' + file), /penguin/i, file);
  }
});
