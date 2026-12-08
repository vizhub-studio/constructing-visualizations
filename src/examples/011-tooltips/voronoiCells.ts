import { Delaunay } from 'd3-delaunay';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { margin, xValue, yValue } from './config';

// One Voronoi cell per row, around the row's mark. The tessellation is
// clipped to the plot area so the cells do not spill over the axes and
// labels that live in the margins.
export function voronoiCells(
  data: PenguinRow[],
  { xScale, yScale }: Scales,
  width: number,
  height: number,
) {
  const delaunay = Delaunay.from(
    data,
    (d) => xScale(xValue(d)),
    (d) => yScale(yValue(d)),
  );
  return delaunay.voronoi([
    margin.left,
    margin.top,
    width - margin.right,
    height - margin.bottom,
  ]);
}
