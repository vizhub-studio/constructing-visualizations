import { Delaunay } from 'd3-delaunay';
import { bindCellPointers, indexedCells, type IndexedCell } from './cellPointers';
import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './usePenguinsDataset';
import type { Margin } from './margin';

// The tooltip's anchor point in viewport coordinates, plus the index of the
// hovered row (so other layers can highlight it).
export interface TooltipState {
  x: number;
  y: number;
  index: number;
}

export interface RenderVoronoiOverlayOptions {
  data: PenguinRow[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
  width: number;
  height: number;
  margin: Margin;
  setTooltip: (tooltip: TooltipState | null) => void;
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
  const {
    data,
    xScale,
    yScale,
    xValue,
    yValue,
    width,
    height,
    margin,
    setTooltip,
    showVoronoi,
  } = options;

  if (width <= margin.left + margin.right || height <= margin.top + margin.bottom) {
    group.selectAll('path').remove();
    return;
  }
  const delaunay = Delaunay.from(
    data,
    (d) => xScale(xValue(d)),
    (d) => yScale(yValue(d)),
  );

  // Clip the tessellation to the plot area so the cells do not spill over
  // the axes and labels that live in the margins.
  const voronoi = delaunay.voronoi([
    margin.left,
    margin.top,
    width - margin.right,
    height - margin.bottom,
  ]);

  const node = group.node();
  if (!node) return;
  const cells = indexedCells(data, i => voronoi.renderCell(i));
  const paths = group
    .selectAll<SVGPathElement, IndexedCell<PenguinRow>>('path')
    .data(cells, d => d.index)
    .join('path')
    .attr('d', d => d.path)
    .attr('fill', 'none')
    .attr('stroke', showVoronoi ? 'black' : 'none')
    .attr('stroke-width', 1)
    .attr('pointer-events', 'all');

  return bindCellPointers(paths, node, (event, cell) => {
      const svg = (event.currentTarget as SVGPathElement).ownerSVGElement;
      const screenCTM = svg?.getScreenCTM();
      if (!screenCTM) return;
      const anchor = new DOMPoint(
        xScale(xValue(cell.row)), yScale(yValue(cell.row)),
      ).matrixTransform(screenCTM);
      setTooltip({ x: anchor.x, y: anchor.y, index: cell.index });
  }, () => setTooltip(null));
}
