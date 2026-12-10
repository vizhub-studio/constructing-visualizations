import { indexedCells, type IndexedCell } from './cellPointers';
import { bindTooltipPointers } from './bindTooltipPointers';
import { margin } from './config';
import type { Selection } from 'd3-selection';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
import { voronoiCells } from './voronoiCells';
import type { TooltipState } from './Tooltip';

export interface RenderVoronoiOverlayOptions extends Scales {
  data: PenguinRow[];
  width: number;
  height: number;
  setTooltip: (tooltip: TooltipState | null) => void;
  showVoronoi: boolean;
}

export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, width, height } = options;
  const { setTooltip, showVoronoi } = options;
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

  return bindTooltipPointers(paths, node, options, setTooltip);
}
