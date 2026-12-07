import type { AxisScale, Interval } from './openRouterModels';

// The pixel range is reversed on vertical axes. Preserve exact domain
// endpoints (including zero price) when the brush touches the scale edge.
export function domainInterval(y: AxisScale, pixels: Interval): Interval {
  const [low, high] = y.domain();
  const [start, end] = y.range();
  function invert(pixel: number) {
    if (Math.abs(pixel - start) < 0.001) return low;
    if (Math.abs(pixel - end) < 0.001) return high;
    return y.invert(pixel);
  }
  const a = invert(pixels[0]),
    b = invert(pixels[1]);
  return [Math.min(a, b), Math.max(a, b)];
}
