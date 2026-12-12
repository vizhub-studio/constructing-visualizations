import type { Swatch } from './Scheme';

export const formatIncome = (value: number) =>
  '$' + Math.round(value / 1000) + 'k';

export function rampSwatches(
  color: (value: number) => string,
  ticks: number[],
): Swatch[] {
  return ticks.map((value) => ({
    color: color(value),
    label: formatIncome(value),
  }));
}
