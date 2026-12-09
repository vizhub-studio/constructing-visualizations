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
import { toViewportPoint } from './toViewportPoint';
import { xValue, yValue } from './config';
import type { TooltipState } from './Tooltip';

export interface RenderVoronoiOverlayOptions extends Scales {
  data: PenguinRow[];
  width: number;
  height: number;
  setTooltip: (tooltip: TooltipState | null) => void;
  showVoronoi: boolean;
}

// Invisible Voronoi cells over the marks, as in Example 011. Here the
// mouseover handler also converts the mark's position to viewport
// coordinates, so React only has to render a fixed-position element.
export function renderVoronoiOverlay(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderVoronoiOverlayOptions,
) {
  const { data, xScale, yScale, width, height } = options;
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

  return bindCellPointers(
    paths,
    node,
    (event, cell) => {
      const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
      const x = xScale(xValue(cell.row));
      const anchor = svg && toViewportPoint(svg, x, yScale(yValue(cell.row)));
      if (anchor) setTooltip({ ...anchor, index: cell.index });
    },
    () => setTooltip(null),
  );
}
