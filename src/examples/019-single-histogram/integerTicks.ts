import type { ScaleLinear } from 'd3-scale';

// Counts are whole penguins, so drop any fractional ticks that a small
// maximum count would otherwise produce.
export const integerTicks = (yScale: ScaleLinear<number, number>) =>
  yScale.ticks(5).filter((value) => Number.isInteger(value));
