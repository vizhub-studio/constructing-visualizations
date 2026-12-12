import type { ScaleLinear } from 'd3-scale';
import type { Window } from './selection';

type Scale = ScaleLinear<number, number>;
type Box = [[number, number], [number, number]];

export function toBounds(box: Box, x: Scale, y: Scale, size: number) {
  return [
    [x.invert(box[0][0]), y.invert(size - box[1][1])],
    [x.invert(box[1][0]), y.invert(size - box[0][1])],
  ] satisfies Window['bounds'];
}

export function toPixels(
  bounds: Window['bounds'], x: Scale, y: Scale, size: number,
): Box {
  const [[left, low], [right, high]] = bounds;
  return [[x(left), size - y(high)], [x(right), size - y(low)]];
}
