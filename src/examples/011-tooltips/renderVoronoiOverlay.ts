import {
  bindCellPointers,
  indexedCells,
  type IndexedCell,
} from './cellPointers';
import { margin } from './config';
import type { Selection } from 'd3-selection';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { voronoiCells } from './voronoiCells';

export interface RenderVoronoiOverlayOptions extends Scales {
  data: PenguinRow[];
  width: number;
  height: number;
  setHoveredIndex: (index: number | null) => void;
  showVoronoi: boolean;
}

// An invisible Voronoi tessellation drawn on top of the marks. Each cell
// contains exactly one data point, so a cell acts as an oversized (and
// therefore easy to hit) target for the small circle at its center. The cell
// borders are hidden unless showVoronoi is set (the "V" easter egg).
export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, width, height, setHoveredIndex, showVoronoi } = options;
  if (
    width <= margin.left + margin.right ||
    height <= margin.top + margin.bottom
  ) {
    group.selectAll('path').remove();
    return;
  }
  const voronoi = voronoiCells(data, options, width, height);

  const node = group.node();
  if (!node) return;
  const cells = indexedCells(data, (i) => voronoi.renderCell(i));
  const paths = group
    .selectAll<SVGPathElement, IndexedCell<PenguinRow>>('path')
    .data(cells, (d) => d.index)
    .join('path')
    .attr('d', (d) => d.path)
    .attr('fill', 'none')
    .attr('stroke', showVoronoi ? 'black' : 'none')
    .attr('stroke-width', 1)
    .attr('pointer-events', 'all');

  return bindCellPointers(
    paths,
    node,
    (_event, cell) => {
      setHoveredIndex(cell.index);
    },
    () => setHoveredIndex(null),
  );
}
