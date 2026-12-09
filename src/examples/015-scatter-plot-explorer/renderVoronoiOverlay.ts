import type { Selection } from 'd3-selection';
import {
  bindCellPointers,
  indexedCells,
  type IndexedCell,
} from './cellPointers';
import type { PenguinRow } from './usePenguinsDataset';
import { voronoiCells, type Placement } from './voronoiCells';
import { anchorTooltip } from './anchorTooltip';
import type { TooltipState } from './Tooltip';

export interface RenderVoronoiOverlayOptions extends Placement {
  data: PenguinRow[];
  width: number;
  height: number;
  setTooltip: (tooltip: TooltipState | null) => void;
  showVoronoi: boolean;
}

// An invisible Voronoi tessellation drawn on top of the marks. Each cell is an
// oversized, easy to hit target for the small circle at its center. The cell
// borders are hidden unless showVoronoi is set (the "V" easter egg).
export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, width, height, setTooltip, showVoronoi } = options;
  const voronoi = voronoiCells(data, options, width, height);
  const node = group.node();
  if (!voronoi || !node) {
    group.selectAll('path').remove();
    return;
  }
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

  const show = anchorTooltip(options);
  return bindCellPointers(paths, node, show, () => setTooltip(null));
}
