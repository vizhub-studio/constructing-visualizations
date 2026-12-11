import { stack, stackOffsetWiggle, stackOrderInsideOut } from 'd3-shape';
import type { Revenue } from './parseRevenue';

const groupColors = new Map([
  ['Disc', '#27586b'],
  ['Tape', '#926044'],
  ['Vinyl', '#914c5c'],
  ['Other', '#62718a'],
  ['Download', '#755599'],
  ['Streaming', '#42755d'],
]);

export interface AnnualRevenue {
  year: number;
  values: Map<string, number>;
}

export function prepareMusic(rows: Revenue[]) {
  const annual = new Map<number, AnnualRevenue>();
  const groups = new Map<string, string>();
  for (const { year, format, group, revenue } of rows) {
    const row = annual.get(year) ?? { year, values: new Map<string, number>() };
    if (row.values.has(format)) throw new Error('Duplicate year and format');
    row.values.set(format, revenue);
    annual.set(year, row);
    groups.set(format, group);
  }
  const years = [...annual.values()].sort((a, b) => a.year - b.year);
  const formats = [...groups.keys()];
  if (years.some(({ values }) => values.size !== formats.length)) {
    throw new Error('Incomplete year and format grid');
  }
  const layers = stack<AnnualRevenue>()
    .keys(formats)
    .value((row, key) => row.values.get(key)!)
    .order(stackOrderInsideOut)
    .offset(stackOffsetWiggle)(years);
  const color = (format: string) => groupColors.get(groups.get(format)!) ??
    '#62718a';
  return { years, formats, layers, color };
}

export type MusicModel = ReturnType<typeof prepareMusic>;
