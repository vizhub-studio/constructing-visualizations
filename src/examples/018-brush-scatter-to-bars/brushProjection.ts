import type { ScatterScales } from './useScatterScales';
import type { DomainRect } from './brushPredicate';
import { margin } from './config';

// A pixel rectangle: [[left, top], [right, bottom]].
export type RectSelection = [[number, number], [number, number]];

// Pixels are only one projection of the selection; the data-space interval is
// the source of truth, so it can be projected onto whatever scales are
// current.
export function projectRange(
  range: DomainRect,
  { xScale, yScale }: ScatterScales,
): RectSelection {
  return [
    [xScale(range.x[0]), yScale(range.y[1])],
    [xScale(range.x[1]), yScale(range.y[0])],
  ];
}

export function invertSelection(
  selection: RectSelection,
  { xScale, yScale }: ScatterScales,
): DomainRect {
  const [[x0, y0], [x1, y1]] = selection;

  // The y scale is flipped, so the top pixel of the brush maps to the larger
  // data value. Normalize both intervals to low-to-high as we invert.
  return {
    x: [xScale.invert(Math.min(x0, x1)), xScale.invert(Math.max(x0, x1))],
    y: [yScale.invert(Math.max(y0, y1)), yScale.invert(Math.min(y0, y1))],
  };
}

// The brush is constrained to the plot area inside the margins.
export function brushExtent(width: number, height: number): RectSelection {
  return [
    [margin.left, margin.top],
    [width - margin.right, height - margin.bottom],
  ];
}
