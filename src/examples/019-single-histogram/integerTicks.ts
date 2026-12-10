import type { ScaleLinear } from 'd3-scale';

export const integerTicks = (yScale: ScaleLinear<number, number>) =>
  yScale.ticks(5).filter((value) => Number.isInteger(value));
