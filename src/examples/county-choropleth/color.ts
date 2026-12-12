import { scaleSequential } from 'd3-scale';

export const ticks = [25000, 50000, 75000, 100000, 125000];
export const color = scaleSequential(
  (t: number) => `hsl(212,60%,${94 - 65 * t}%)`,
)
  .domain([25000, 125000])
  .clamp(true);
export const missing = '#ccc';
