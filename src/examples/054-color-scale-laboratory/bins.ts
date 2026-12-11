import { bin } from 'd3-array';
import { binCount } from './config';

export interface ValueBin {
  x0: number;
  x1: number;
  count: number;
}

export function binValues(values: number[]): ValueBin[] {
  const bins = bin<number, number>().thresholds(binCount)(values);
  // With nonempty finite input, every bin has finite bounds.
  return bins.map((b) => ({
    x0: b.x0 as number,
    x1: b.x1 as number,
    count: b.length,
  }));
}
