import type { Swatch } from './Scheme';

const dollars = (value: number) => '$' + String(value);

export function quantileLegend(
  colors: readonly string[],
  thresholds: number[],
): Swatch[] {
  if (thresholds.some((value) => !Number.isFinite(value))) return [];
  return colors.flatMap((color, i) => {
    const lower = thresholds[i - 1];
    const upper = thresholds[i];
    // Repeated thresholds represent an empty interval.
    if (lower !== undefined && lower === upper) return [];
    const label =
      lower === undefined
        ? '< ' + dollars(upper)
        : upper === undefined
          ? '≥ ' + dollars(lower)
          : dollars(lower) + ' to < ' + dollars(upper);
    return [{ color, label }];
  });
}
