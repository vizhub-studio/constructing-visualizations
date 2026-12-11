import type { ScaleTime } from 'd3-scale';
import { day } from './dates.ts';
import type { DateRange } from './types';

export function dateBrushRange(
  x: ScaleTime<number, number>,
  pixels: [number, number] | null,
): DateRange | null {
  return pixels
    ? [
        Math.floor(+x.invert(pixels[0]) / day) * day,
        Math.ceil(+x.invert(pixels[1]) / day) * day,
      ]
    : null;
}
