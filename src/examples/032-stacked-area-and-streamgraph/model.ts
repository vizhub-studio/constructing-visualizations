import { schemeTableau10 } from 'd3-scale-chromatic';
import { group } from 'd3-array';
import { scaleOrdinal } from 'd3-scale';
import { stack, stackOffsetNone, stackOffsetSilhouette } from 'd3-shape';
import type { Minute } from './renderAreas';
import type { useActivityDataset } from './useActivityDataset';

export function prepareModel(
  data: NonNullable<ReturnType<typeof useActivityDataset>['data']>,
) {
  const labels = new Map(data.map((row) => [row.tier_code, row.tier_label]));
  const keys = [...labels.keys()].sort();
  const color = scaleOrdinal<string, string>()
    .domain(keys)
    .range(
      keys.map(
        (_, i) => schemeTableau10[i] ?? `hsl(${(i * 137.508) % 360},48%,48%)`,
      ),
    );
  const minutes = [...group(data, (row) => row.minute_of_day)]
    .sort(([a], [b]) => a - b)
    .map(([minute, rows]) => ({
      minute,
      shares: new Map(rows.map((row) => [row.tier_code, row.share])),
    }));
  return { keys, labels, minutes, color };
}

export function makeLayers(
  model: ReturnType<typeof prepareModel>,
  stream: boolean,
) {
  return stack<Minute>()
    .keys(model.keys)
    .value((row, key) => row.shares.get(key) ?? 0)
    .offset(stream ? stackOffsetSilhouette : stackOffsetNone)(model.minutes);
}
