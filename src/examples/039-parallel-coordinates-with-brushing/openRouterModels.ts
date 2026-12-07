import { extent, max, median } from 'd3-array';
import { scaleLinear, scaleLog, type ScaleContinuousNumeric } from 'd3-scale';

// Reviewed in docs/data-reviews/parallel-coordinates.md.
export interface ModelRow {
  model_id: string;
  name: string;
  provider: string;
  context_length: number;
  prompt_price_per_token: number;
  completion_price_per_token: number;
  modality: string;
  snapshot_date: string;
  description: string;
  created_timestamp: string;
}

const number = (text: string | undefined) =>
  text?.trim() ? Number(text) : NaN;

export function parseModelRow(row: Record<string, string>): ModelRow {
  return {
    model_id: row.model_id,
    name: row.name,
    provider: row.provider,
    context_length: number(row.context_length),
    prompt_price_per_token: number(row.prompt_price_per_token),
    completion_price_per_token: number(row.completion_price_per_token),
    modality: row.modality,
    snapshot_date: row.snapshot_date,
    description: row.description,
    created_timestamp: row.created_timestamp,
  };
}

// USD per token to USD per million tokens, rounded to a millionth of a dollar
// so floating-point noise (150.00000000000003) cannot widen the domain.
export const perMillion = (perToken: number) =>
  Math.round(perToken * 1e12) / 1e6;

export type AxisKey = 'context' | 'input' | 'output';
export type Interval = [number, number];
export type Filters = Partial<Record<AxisKey, Interval>>;
export type AxisScale = ScaleContinuousNumeric<number, number>;

export interface Axis {
  key: AxisKey;
  label: string;
  scale: 'log' | 'linear';
  value: (row: ModelRow) => number;
}

export const axes: Axis[] = [
  {
    key: 'context',
    label: 'Context (tokens, log)',
    scale: 'log',
    value: (row) => row.context_length,
  },
  {
    key: 'input',
    label: 'Input $ / M tokens',
    scale: 'linear',
    value: (row) => perMillion(row.prompt_price_per_token),
  },
  {
    key: 'output',
    label: 'Output $ / M tokens',
    scale: 'linear',
    value: (row) => perMillion(row.completion_price_per_token),
  },
];

const inputPrice = axes[1].value;
const outputPrice = axes[2].value;

// Prices must be known and non-negative (zero is a real, free price); context
// must be positive for the log scale. Negative prices have no documented meaning.
export function isEligible(row: ModelRow) {
  return (
    Number.isFinite(row.context_length) &&
    row.context_length > 0 &&
    Number.isFinite(row.prompt_price_per_token) &&
    row.prompt_price_per_token >= 0 &&
    Number.isFinite(row.completion_price_per_token) &&
    row.completion_price_per_token >= 0
  );
}

export interface ModelSet {
  eligible: ModelRow[];
  excluded: ModelRow[];
  free: ModelRow[];
  snapshotDates: string[];
  contextDomain: Interval | null;
  // Shared by the input and output axes so their heights are comparable.
  priceDomain: Interval;
  medians: { input: number; output: number };
}

export function prepareModels(rows: ModelRow[]): ModelSet {
  const eligible = rows.filter(isEligible);
  const excluded = rows.filter((row) => !isEligible(row));
  const free = eligible.filter(
    (row) =>
      row.prompt_price_per_token === 0 && row.completion_price_per_token === 0,
  );
  const [low, high] = extent(eligible, (row) => row.context_length);
  const highestPrice = Math.max(
    max(eligible, inputPrice) ?? 0,
    max(eligible, outputPrice) ?? 0,
  );
  return {
    eligible,
    excluded,
    free,
    snapshotDates: [...new Set(rows.map((row) => row.snapshot_date))].sort(),
    contextDomain: low === undefined || high === undefined ? null : [low, high],
    priceDomain: [0, highestPrice > 0 ? highestPrice : 1],
    medians: {
      input: median(eligible, inputPrice) ?? NaN,
      output: median(eligible, outputPrice) ?? NaN,
    },
  };
}

// range is [bottom, top] in pixels.
export function axisScale(
  axis: Axis,
  set: ModelSet,
  range: Interval,
): AxisScale | null {
  if (axis.scale === 'log') {
    return set.contextDomain
      ? scaleLog().domain(set.contextDomain).nice().range(range)
      : null;
  }
  return scaleLinear().domain(set.priceDomain).range(range);
}

export function matchesFilters(row: ModelRow, filters: Filters) {
  return axes.every((axis) => {
    const range = filters[axis.key];
    if (!range) return true;
    const value = axis.value(row);
    return value >= range[0] && value <= range[1];
  });
}
