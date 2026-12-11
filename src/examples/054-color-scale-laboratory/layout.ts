import type { Dimensions } from './useDimensions';
import { margin } from './config';

export function layout({ width, height }: Dimensions) {
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  if (innerWidth <= 0 || innerHeight <= 0) return null;
  return { width: innerWidth, height: innerHeight };
}
