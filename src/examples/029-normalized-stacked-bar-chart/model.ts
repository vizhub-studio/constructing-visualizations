import { rollup } from 'd3-array';
import { stack, stackOffsetExpand } from 'd3-shape';
import type { ReligionRow } from './useReligionDataset';

const country = (row: ReligionRow) => row.iso3;
const religion = (row: ReligionRow) => row.religion;

export function religionPopulations(data: ReligionRow[]) {
  const totals = rollup(data, (rows) => rows[0].population, country);
  const countries = [...totals.keys()]
    .sort((a, b) => totals.get(b)! - totals.get(a)! || a.localeCompare(b))
    .slice(0, 10);
  const religionKeys = [...new Set(data.map(religion))].sort();
  const counts = rollup(
    data,
    (rows) => (rows[0].population * rows[0].share) / 100,
    country,
    religion,
  );
  const layers = stack<string>()
    .keys(religionKeys)
    .value((group, key) => counts.get(group)?.get(key) ?? 0)
    .offset(stackOffsetExpand)(countries);
  const bars = layers.flatMap((layer) =>
    layer.map((point) => ({
      group: point.data,
      key: layer.key,
      low: point[0],
      high: point[1],
    })),
  );
  return { countries, religionKeys, bars };
}

export type Model = ReturnType<typeof religionPopulations>;

