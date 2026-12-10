import type { Bin } from 'd3-array';
import type { NumericAttribute } from './NumericAttribute';
import type { PenguinRow } from './usePenguinsDataset';

// `d3.bin` returns arrays of rows with the interval attached. These accessors
// name the channels the histogram encodes, so the scales and bars agree on
// which part of a bin is the position and which part is the count.
//
// The key distinguishes one manufactured set of intervals from the next. Every
// bar receives a key built from the actual number of bins d3 produced and the
// bar's index. When the actual count stays the same, old and new keys match and
// the bars update in place; when it changes, the old bars leave and the new
// bars enter.
export interface HistogramBin extends Bin<PenguinRow, number> {
  key: string;
}

export const binStart = (bin: HistogramBin) => bin.x0 ?? 0;
export const binEnd = (bin: HistogramBin) => bin.x1 ?? 0;
export const binFrequency = (bin: HistogramBin) => bin.length;
export const binKey = (bin: HistogramBin) => bin.key;

// The readout spells out the interval boundaries, which is the part of a
// histogram that the bars themselves cannot show precisely.
export function formatBinRange(
  bin: HistogramBin,
  attribute: NumericAttribute,
): string {
  const start = attribute.format(binStart(bin));
  const end = attribute.format(binEnd(bin));
  return `${start}–${end} ${attribute.unit}`;
}
