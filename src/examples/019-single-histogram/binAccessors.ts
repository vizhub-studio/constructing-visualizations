import type { Bin } from 'd3-array';
import type { NumericAttribute } from './NumericAttribute';
import type { PenguinRow } from './PenguinRow';

export interface HistogramBin extends Bin<PenguinRow, number> {
  key: string;
}

export const binStart = (bin: HistogramBin) => bin.x0 ?? 0;
export const binEnd = (bin: HistogramBin) => bin.x1 ?? 0;
export const binFrequency = (bin: HistogramBin) => bin.length;
export const binKey = (bin: HistogramBin) => bin.key;

export function formatBinRange(
  bin: HistogramBin,
  attribute: NumericAttribute,
): string {
  const start = attribute.format(binStart(bin));
  const end = attribute.format(binEnd(bin));
  return `${start}–${end} ${attribute.unit}`;
}
