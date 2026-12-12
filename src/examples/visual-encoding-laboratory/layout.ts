import type { Dimensions } from './useDimensions';
import { margin, markPadding } from './config.ts';

export function layout(
  { width, height }: Dimensions,
  columns: number,
  rows: number,
) {
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const minCell = 2 * markPadding;
  if (innerWidth / columns <= minCell || innerHeight / rows <= minCell) {
    return null;
  }
  return { width: innerWidth, rowHeight: innerHeight / rows };
}
