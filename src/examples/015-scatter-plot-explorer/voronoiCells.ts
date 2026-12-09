import { Delaunay } from 'd3-delaunay';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { margin } from './config';

export interface Placement extends Scales {
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
}

// One Voronoi cell per row, around the row's mark. The tessellation is
// clipped to the plot area so the cells do not spill over the axes and
// labels that live in the margins. There are no cells without a plot area.
export function voronoiCells(
  data: PenguinRow[],
  { xScale, yScale, xValue, yValue }: Placement,
  width: number,
  height: number,
) {
  const right = width - margin.right;
  const bottom = height - margin.bottom;
  if (right <= margin.left || bottom <= margin.top) return null;
  const delaunay = Delaunay.from(
    data,
    (d) => xScale(xValue(d)),
    (d) => yScale(yValue(d)),
  );
  return delaunay.voronoi([margin.left, margin.top, right, bottom]);
}
